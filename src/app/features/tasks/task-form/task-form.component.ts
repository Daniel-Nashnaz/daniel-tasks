import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { TaskService } from '../../../core/services/task.service';
import {
  NewTask,
  PRIORITY_LABELS,
  STATUS_LABELS,
  Task,
  TaskPriority,
  TaskStatus,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '../../../core/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly taskService = inject(TaskService);
  private readonly destroyRef = inject(DestroyRef);

  readonly statuses = TASK_STATUSES;
  readonly priorities = TASK_PRIORITIES;
  readonly statusLabels = STATUS_LABELS;
  readonly priorityLabels = PRIORITY_LABELS;

  readonly editingId = signal<string | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    description: ['', [Validators.maxLength(2000)]],
    status: this.fb.nonNullable.control<TaskStatus>('todo', Validators.required),
    priority: this.fb.nonNullable.control<TaskPriority>('medium', Validators.required),
    assignee: ['', [Validators.maxLength(60)]],
    dueDate: this.fb.nonNullable.control<string>('', { validators: [futureOrTodayValidator] }),
  });

  constructor() {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const id = params.get('id');
        if (!id) {
          this.editingId.set(null);
          return;
        }
        this.editingId.set(id);
        this.loading.set(true);
        this.taskService.getById(id).subscribe({
          next: t => {
            this.form.patchValue({
              title: t.title,
              description: t.description,
              status: t.status,
              priority: t.priority,
              assignee: t.assignee,
              dueDate: t.dueDate ? t.dueDate.slice(0, 10) : '',
            });
            this.loading.set(false);
          },
          error: err => {
            this.loading.set(false);
            this.error.set(err?.message ?? 'Could not load task');
          },
        });
      });
  }

  get title() { return this.form.controls.title; }
  get description() { return this.form.controls.description; }
  get assignee() { return this.form.controls.assignee; }
  get dueDate() { return this.form.controls.dueDate; }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: NewTask = {
      title: raw.title.trim(),
      description: raw.description.trim(),
      status: raw.status,
      priority: raw.priority,
      assignee: raw.assignee.trim(),
      dueDate: raw.dueDate ? new Date(raw.dueDate).toISOString() : null,
    };

    this.saving.set(true);
    this.error.set(null);

    const id = this.editingId();
    const op$ = id
      ? this.taskService.update(id, payload)
      : this.taskService.create(payload);

    op$.subscribe({
      next: (task: Task) => {
        this.saving.set(false);
        this.router.navigate(['/tasks', task.id]);
      },
      error: err => {
        this.saving.set(false);
        this.error.set(err?.message ?? 'Save failed');
      },
    });
  }

  cancel(): void {
    const id = this.editingId();
    this.router.navigate(id ? ['/tasks', id] : ['/tasks']);
  }
}

function futureOrTodayValidator(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value;
  if (!value) return null;
  const picked = new Date(value);
  if (Number.isNaN(picked.getTime())) return { invalidDate: true };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return picked.getTime() >= today.getTime() ? null : { pastDate: true };
}
