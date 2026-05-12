import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, defer, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

import { NewTask, Task, TaskStatus, TaskUpdate } from '../models/task.model';
import { TaskApi } from './task-api';

const STORAGE_KEY = 'daniel-tasks/v1';
// Latency simulates a real backend; small enough to stay snappy in dev.
const SIMULATED_LATENCY_MS = 250;

@Injectable({ providedIn: 'root' })
export class TaskService implements TaskApi {
  private readonly tasks$ = new BehaviorSubject<Task[]>(this.loadFromStorage());

  readonly all$: Observable<Task[]> = this.tasks$.asObservable();

  list(): Observable<Task[]> {
    return defer(() => of(this.tasks$.value)).pipe(delay(SIMULATED_LATENCY_MS));
  }

  getById(id: string): Observable<Task> {
    return defer(() => {
      const found = this.tasks$.value.find(t => t.id === id);
      return found
        ? of(found)
        : throwError(() => new Error(`Task ${id} not found`));
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }

  create(input: NewTask): Observable<Task> {
    return defer(() => {
      const now = new Date().toISOString();
      const task: Task = {
        ...input,
        id: cryptoId(),
        createdAt: now,
        updatedAt: now,
      };
      this.commit([task, ...this.tasks$.value]);
      return of(task);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }

  update(id: string, patch: TaskUpdate): Observable<Task> {
    return defer(() => {
      const existing = this.tasks$.value.find(t => t.id === id);
      if (!existing) {
        return throwError(() => new Error(`Task ${id} not found`));
      }
      // Re-pin id/createdAt so they can't be patched away accidentally.
      const updated: Task = {
        ...existing,
        ...patch,
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
      };
      this.commit(this.tasks$.value.map(t => (t.id === id ? updated : t)));
      return of(updated);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }

  remove(id: string): Observable<void> {
    return defer(() => {
      this.commit(this.tasks$.value.filter(t => t.id !== id));
      return of(void 0);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }

  setStatus(id: string, status: TaskStatus): Observable<Task> {
    return this.update(id, { status });
  }

  private commit(next: Task[]): void {
    this.tasks$.next(next);
    this.saveToStorage(next);
  }

  private loadFromStorage(): Task[] {
    if (typeof localStorage === 'undefined') return seedTasks();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = seedTasks();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.every(isTaskShape)
        ? (parsed as Task[])
        : seedTasks();
    } catch {
      return seedTasks();
    }
  }

  private saveToStorage(tasks: Task[]): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Quota exceeded or storage disabled — non-fatal for an in-memory app.
    }
  }
}

/** Minimal runtime check so corrupt localStorage entries fall back to the seed. */
function isTaskShape(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v['id'] === 'string' &&
    typeof v['title'] === 'string' &&
    typeof v['status'] === 'string'
  );
}

function cryptoId(): string {
  // crypto.randomUUID is available on every modern browser & Node 20.
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function seedTasks(): Task[] {
  const now = new Date();
  const iso = (offsetDays: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString();
  };
  return [
    {
      id: cryptoId(),
      title: 'Rotate staging DB credentials',
      description: 'Quarterly rotation. Coordinate with the platform team before the window.',
      status: 'todo',
      priority: 'high',
      assignee: 'Maya',
      dueDate: iso(2),
      createdAt: iso(-3),
      updatedAt: iso(-3),
    },
    {
      id: cryptoId(),
      title: 'Investigate intermittent 502s on /reports',
      description: 'Started after the gateway upgrade last Friday. Affects ~1% of requests.',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Tomer',
      dueDate: iso(1),
      createdAt: iso(-1),
      updatedAt: iso(0),
    },
    {
      id: cryptoId(),
      title: 'Onboard new SRE — laptop & access',
      description: 'Provision laptop, add to PagerDuty rotation, share runbook.',
      status: 'todo',
      priority: 'medium',
      assignee: 'Liat',
      dueDate: iso(5),
      createdAt: iso(-2),
      updatedAt: iso(-2),
    },
    {
      id: cryptoId(),
      title: 'Archive Q3 incident reports',
      description: 'Move from working bucket into the cold-storage archive.',
      status: 'done',
      priority: 'low',
      assignee: 'Maya',
      dueDate: null,
      createdAt: iso(-10),
      updatedAt: iso(-7),
    },
  ];
}
