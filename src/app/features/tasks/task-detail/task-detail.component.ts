import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';

import { TaskService } from '../../../core/services/task.service';
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  Task,
} from '../../../core/models/task.model';
import { StatusBadgeComponent } from '../../../shared/status-badge/status-badge.component';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, StatusBadgeComponent],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly taskService = inject(TaskService);
  private readonly destroyRef = inject(DestroyRef);

  readonly statusLabels = STATUS_LABELS;
  readonly priorityLabels = PRIORITY_LABELS;

  readonly task = signal<Task | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly deleting = signal(false);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap(params => this.taskService.getById(params.get('id')!)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: task => {
          this.task.set(task);
          this.loading.set(false);
        },
        error: err => {
          this.loading.set(false);
          this.error.set(err?.message ?? 'Could not load task');
        },
      });
  }

  delete(): void {
    const current = this.task();
    if (!current) return;
    if (!confirm(`Delete "${current.title}"?`)) return;

    this.deleting.set(true);
    this.taskService.remove(current.id).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: err => {
        this.deleting.set(false);
        this.error.set(err?.message ?? 'Failed to delete');
      },
    });
  }
}
