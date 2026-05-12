import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';

import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { TaskListComponent } from './task-list.component';

function makeTask(partial: Partial<Task>): Task {
  const now = new Date().toISOString();
  return {
    id: partial.id ?? Math.random().toString(36).slice(2),
    title: partial.title ?? 'Untitled',
    description: partial.description ?? '',
    status: partial.status ?? 'todo',
    priority: partial.priority ?? 'medium',
    assignee: partial.assignee ?? '',
    dueDate: partial.dueDate ?? null,
    createdAt: partial.createdAt ?? now,
    updatedAt: partial.updatedAt ?? now,
  };
}

describe('TaskListComponent', () => {
  let store$: BehaviorSubject<Task[]>;
  let fixture: ComponentFixture<TaskListComponent>;
  let component: TaskListComponent;

  const tasks: Task[] = [
    makeTask({ id: '1', title: 'Rotate DB credentials', status: 'todo', updatedAt: '2025-01-03T00:00:00.000Z' }),
    makeTask({ id: '2', title: 'Fix 502s on /reports',  status: 'in-progress', updatedAt: '2025-01-05T00:00:00.000Z' }),
    makeTask({ id: '3', title: 'Archive Q3 incidents',  status: 'done', updatedAt: '2025-01-01T00:00:00.000Z' }),
  ];

  beforeEach(async () => {
    store$ = new BehaviorSubject<Task[]>(tasks);
    const stub: Partial<TaskService> = {
      all$: store$.asObservable(),
      list: () => of(tasks),
      setStatus: jasmine.createSpy('setStatus').and.returnValue(of(tasks[0])),
    };

    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
      providers: [
        provideRouter([]),
        { provide: TaskService, useValue: stub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('filters tasks by status and search query', fakeAsync(() => {
    tick();
    expect(component.tasks().length).toBe(3);

    component.statusFilter.setValue('done');
    tick();
    expect(component.tasks().map(t => t.id)).toEqual(['3']);

    component.statusFilter.setValue('all');
    component.search.setValue('reports');
    tick();
    expect(component.tasks().map(t => t.id)).toEqual(['2']);
  }));

  it('sorts by most recently updated by default and switches when sort changes', fakeAsync(() => {
    tick();
    expect(component.tasks().map(t => t.id)).toEqual(['2', '1', '3']);

    component.sortKey.setValue('title-asc');
    tick();
    expect(component.tasks().map(t => t.title)).toEqual([
      'Archive Q3 incidents',
      'Fix 502s on /reports',
      'Rotate DB credentials',
    ]);
  }));
});
