import { Observable } from 'rxjs';
import { NewTask, Task, TaskStatus, TaskUpdate } from '../models/task.model';

export interface TaskApi {
  /** Live stream of the full collection. Useful for views that should react to writes. */
  readonly all$: Observable<Task[]>;

  list(): Observable<Task[]>;
  getById(id: string): Observable<Task>;
  create(input: NewTask): Observable<Task>;
  update(id: string, patch: TaskUpdate): Observable<Task>;
  remove(id: string): Observable<void>;

  /** Convenience: most consumers only ever toggle the status field. */
  setStatus(id: string, status: TaskStatus): Observable<Task>;
}
