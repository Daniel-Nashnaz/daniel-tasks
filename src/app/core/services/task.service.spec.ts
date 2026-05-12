import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { TaskService } from './task.service';
import { NewTask, Task } from '../models/task.model';

const STORAGE_KEY = 'daniel-tasks/v1';

function makeNew(overrides: Partial<NewTask> = {}): NewTask {
  return {
    title: 'Test task',
    description: '',
    status: 'todo',
    priority: 'medium',
    assignee: '',
    dueDate: null,
    ...overrides,
  };
}

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('seeds tasks on first load and persists them to localStorage', () => {
    const seeded = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Task[];
    expect(seeded.length).toBeGreaterThan(0);
    expect(seeded.every(t => !!t.id && !!t.title)).toBe(true);
  });

  it('hydrates from existing localStorage instead of re-seeding', () => {
    // Reset between tests so this one can prime storage before the service starts.
    TestBed.resetTestingModule();
    const preloaded: Task[] = [{
      id: 'fixed-id',
      title: 'Pre-existing task',
      description: '',
      status: 'in-progress',
      priority: 'low',
      assignee: '',
      dueDate: null,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    }];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preloaded));

    TestBed.configureTestingModule({});
    const fresh = TestBed.inject(TaskService);

    fresh.all$.subscribe(tasks => {
      expect(tasks.length).toBe(1);
      expect(tasks[0].id).toBe('fixed-id');
    });
  });

  it('creates a task and prepends it to the list', fakeAsync(async () => {
    const before = await snapshot(service);

    let created: Task | undefined;
    service.create(makeNew({ title: 'Rotate keys' })).subscribe(t => (created = t));
    tick(500);

    const after = await snapshot(service);
    expect(after.length).toBe(before.length + 1);
    expect(after[0].id).toBe(created!.id);
    expect(after[0].title).toBe('Rotate keys');
    expect(created!.createdAt).toBe(created!.updatedAt);
  }));

  it('updateStatus mutates only the target task and bumps updatedAt', fakeAsync(async () => {
    let created: Task | undefined;
    service.create(makeNew({ title: 'Investigate alert' })).subscribe(t => (created = t));
    tick(500);
    const originalUpdatedAt = created!.updatedAt;

    let updated: Task | undefined;
    service.setStatus(created!.id, 'in-progress').subscribe(t => (updated = t));
    tick(500);

    expect(updated!.status).toBe('in-progress');
    expect(updated!.id).toBe(created!.id);
    expect(updated!.createdAt).toBe(created!.createdAt);
    expect(updated!.updatedAt >= originalUpdatedAt).toBe(true);

    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Task[];
    expect(persisted.find(t => t.id === created!.id)?.status).toBe('in-progress');
  }));

  it('remove drops the task from the store and from localStorage', fakeAsync(async () => {
    let created: Task | undefined;
    service.create(makeNew({ title: 'Temp task' })).subscribe(t => (created = t));
    tick(500);

    service.remove(created!.id).subscribe();
    tick(500);

    const after = await snapshot(service);
    expect(after.find(t => t.id === created!.id)).toBeUndefined();

    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Task[];
    expect(persisted.find(t => t.id === created!.id)).toBeUndefined();
  }));

  it('getById emits an error for unknown ids', fakeAsync(() => {
    let error: unknown;
    service.getById('does-not-exist').subscribe({ error: e => (error = e) });
    tick(500);
    expect(error).toBeDefined();
    expect((error as Error).message).toContain('not found');
  }));
});

async function snapshot(service: TaskService): Promise<Task[]> {
  return await firstValueFrom(service.all$);
}
