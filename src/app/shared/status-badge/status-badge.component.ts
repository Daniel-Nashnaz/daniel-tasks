import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { STATUS_LABELS, TaskStatus } from '../../core/models/task.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="badge" [attr.data-status]="status">{{ label }}</span>`,
  styles: [`
    .badge {
      display: inline-block;
      padding: 0.15rem 0.55rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 500;
      border: 1px solid transparent;
    }
    .badge[data-status="todo"] {
      background: #eef0f3; color: var(--status-todo); border-color: #d8dde3;
    }
    .badge[data-status="in-progress"] {
      background: #fff5e0; color: var(--status-in-progress); border-color: #f1d99b;
    }
    .badge[data-status="done"] {
      background: #e6f4ea; color: var(--status-done); border-color: #b7dec1;
    }
  `],
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: TaskStatus;

  get label(): string {
    return STATUS_LABELS[this.status];
  }
}
