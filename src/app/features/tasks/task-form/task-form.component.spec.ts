import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';

import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { TaskFormComponent } from './task-form.component';

describe('TaskFormComponent (validation)', () => {
  let fixture: ComponentFixture<TaskFormComponent>;
  let component: TaskFormComponent;

  beforeEach(async () => {
    const stub: Partial<TaskService> = {
      all$: new BehaviorSubject<Task[]>([]).asObservable(),
      getById: () => of({} as Task),
      create: jasmine.createSpy('create').and.returnValue(of({ id: 'x' } as Task)),
    };

    await TestBed.configureTestingModule({
      imports: [TaskFormComponent],
      providers: [
        provideRouter([]),
        { provide: TaskService, useValue: stub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('flags title as required and rejects too-short titles', () => {
    expect(component.form.invalid).toBe(true);
    expect(component.title.errors?.['required']).toBeTruthy();

    component.title.setValue('hi');
    expect(component.title.errors?.['minlength']).toBeTruthy();

    component.title.setValue('Investigate prod alert');
    expect(component.title.errors).toBeNull();
  });

  it('rejects past due dates and accepts future ones', () => {
    component.dueDate.setValue('2000-01-01');
    expect(component.dueDate.errors?.['pastDate']).toBeTruthy();

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    component.dueDate.setValue(tomorrow.toISOString().slice(0, 10));
    expect(component.dueDate.errors).toBeNull();
  });

  it('does not call create() when the form is invalid', () => {
    const taskService = TestBed.inject(TaskService) as unknown as { create: jasmine.Spy };
    component.submit();
    expect(taskService.create).not.toHaveBeenCalled();
  });
});
