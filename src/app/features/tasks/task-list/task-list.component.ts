import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { startWith } from 'rxjs/operators';

import { TaskService } from '../../../core/services/task.service';
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  Task,
  TaskStatus,
  TASK_STATUSES,
} from '../../../core/models/task.model';
import { StatusBadgeComponent } from '../../../shared/status-badge/status-badge.component';

type StatusFilter = 'all' | TaskStatus;
type SortKey = 'updated-desc' | 'updated-asc' | 'title-asc' | 'priority';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, StatusBadgeComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent {
  private readonly taskService = inject(TaskService);
  private readonly destroyRef = inject(DestroyRef);

  readonly statuses = TASK_STATUSES;
  readonly statusLabels = STATUS_LABELS;
  readonly priorityLabels = PRIORITY_LABELS;

  readonly search = new FormControl<string>('', { nonNullable: true });
  readonly statusFilter = new FormControl<StatusFilter>('all', { nonNullable: true });
  readonly sortKey = new FormControl<SortKey>('updated-desc', { nonNullable: true });

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly tasks = signal<Task[]>([]);

  constructor() {
    // Initial fetch — uses the service's simulated latency so the loading state actually shows.
    this.taskService.list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loading.set(false),
        error: err => {
          this.loading.set(false);
          this.error.set(err?.message ?? 'Failed to load tasks');
        },
      });

    // After the initial load, react to the live store + filter/sort controls.
    combineLatest([
      this.taskService.all$,
      this.search.valueChanges.pipe(startWith(this.search.value)),
      this.statusFilter.valueChanges.pipe(startWith(this.statusFilter.value)),
      this.sortKey.valueChanges.pipe(startWith(this.sortKey.value)),
    ])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([tasks, search, status, sort]) => {
        this.tasks.set(applyFilters(tasks, search, status, sort));
      });
  }

  onStatusChange(task: Task, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const next = select.value as TaskStatus;
    if (next === task.status) return;
    this.taskService.setStatus(task.id, next).subscribe({
      error: () => {
        // Roll the select back if the call fails.
        select.value = task.status;
        this.error.set('Could not update status. Try again.');
      },
    });
  }

  trackById(_: number, task: Task): string {
    return task.id;
  }
}

function applyFilters(
  tasks: Task[],
  searchRaw: string,
  status: StatusFilter,
  sort: SortKey,
): Task[] {
  const search = searchRaw.trim().toLowerCase();
  const filtered = tasks.filter(t => {
    if (status !== 'all' && t.status !== status) return false;
    if (!search) return true;
    return (
      t.title.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search) ||
      t.assignee.toLowerCase().includes(search)
    );
  });
  return [...filtered].sort(comparator(sort));
}

function comparator(sort: SortKey): (a: Task, b: Task) => number {
  switch (sort) {
    case 'title-asc':
      return (a, b) => a.title.localeCompare(b.title);
    case 'updated-asc':
      return (a, b) => a.updatedAt.localeCompare(b.updatedAt);
    case 'priority': {
      const rank: Record<Task['priority'], number> = { high: 0, medium: 1, low: 2 };
      return (a, b) => rank[a.priority] - rank[b.priority];
    }
    case 'updated-desc':
    default:
      return (a, b) => b.updatedAt.localeCompare(a.updatedAt);
  }
}
