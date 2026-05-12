import {
  BehaviorSubject,
  DestroyRef,
  Observable,
  __spreadProps,
  __spreadValues,
  assertInInjectionContext,
  defer,
  delay,
  inject,
  of,
  takeUntil,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-YGPJCXU2.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((observer) => {
    const unregisterFn = destroyRef.onDestroy(observer.next.bind(observer));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}

// src/app/core/services/task.service.ts
var STORAGE_KEY = "daniel-tasks/v1";
var SIMULATED_LATENCY_MS = 250;
var TaskService = class _TaskService {
  tasks$ = new BehaviorSubject(this.loadFromStorage());
  all$ = this.tasks$.asObservable();
  list() {
    return defer(() => of(this.tasks$.value)).pipe(delay(SIMULATED_LATENCY_MS));
  }
  getById(id) {
    return defer(() => {
      const found = this.tasks$.value.find((t) => t.id === id);
      return found ? of(found) : throwError(() => new Error(`Task ${id} not found`));
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }
  create(input) {
    return defer(() => {
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const task = __spreadProps(__spreadValues({}, input), {
        id: cryptoId(),
        createdAt: now,
        updatedAt: now
      });
      this.commit([task, ...this.tasks$.value]);
      return of(task);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }
  update(id, patch) {
    return defer(() => {
      const existing = this.tasks$.value.find((t) => t.id === id);
      if (!existing) {
        return throwError(() => new Error(`Task ${id} not found`));
      }
      const updated = __spreadProps(__spreadValues(__spreadValues({}, existing), patch), {
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      this.commit(this.tasks$.value.map((t) => t.id === id ? updated : t));
      return of(updated);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }
  remove(id) {
    return defer(() => {
      this.commit(this.tasks$.value.filter((t) => t.id !== id));
      return of(void 0);
    }).pipe(delay(SIMULATED_LATENCY_MS));
  }
  setStatus(id, status) {
    return this.update(id, { status });
  }
  commit(next) {
    this.tasks$.next(next);
    this.saveToStorage(next);
  }
  loadFromStorage() {
    if (typeof localStorage === "undefined")
      return seedTasks();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = seedTasks();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.every(isTaskShape) ? parsed : seedTasks();
    } catch {
      return seedTasks();
    }
  }
  saveToStorage(tasks) {
    if (typeof localStorage === "undefined")
      return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
    }
  }
  static \u0275fac = function TaskService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TaskService, factory: _TaskService.\u0275fac, providedIn: "root" });
};
function isTaskShape(value) {
  if (!value || typeof value !== "object")
    return false;
  const v = value;
  return typeof v["id"] === "string" && typeof v["title"] === "string" && typeof v["status"] === "string";
}
function cryptoId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function seedTasks() {
  const now = /* @__PURE__ */ new Date();
  const iso = (offsetDays) => {
    const d = new Date(now);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString();
  };
  return [
    {
      id: cryptoId(),
      title: "Rotate staging DB credentials",
      description: "Quarterly rotation. Coordinate with the platform team before the window.",
      status: "todo",
      priority: "high",
      assignee: "Maya",
      dueDate: iso(2),
      createdAt: iso(-3),
      updatedAt: iso(-3)
    },
    {
      id: cryptoId(),
      title: "Investigate intermittent 502s on /reports",
      description: "Started after the gateway upgrade last Friday. Affects ~1% of requests.",
      status: "in-progress",
      priority: "high",
      assignee: "Tomer",
      dueDate: iso(1),
      createdAt: iso(-1),
      updatedAt: iso(0)
    },
    {
      id: cryptoId(),
      title: "Onboard new SRE \u2014 laptop & access",
      description: "Provision laptop, add to PagerDuty rotation, share runbook.",
      status: "todo",
      priority: "medium",
      assignee: "Liat",
      dueDate: iso(5),
      createdAt: iso(-2),
      updatedAt: iso(-2)
    },
    {
      id: cryptoId(),
      title: "Archive Q3 incident reports",
      description: "Move from working bucket into the cold-storage archive.",
      status: "done",
      priority: "low",
      assignee: "Maya",
      dueDate: null,
      createdAt: iso(-10),
      updatedAt: iso(-7)
    }
  ];
}

// src/app/core/models/task.model.ts
var TASK_STATUSES = ["todo", "in-progress", "done"];
var TASK_PRIORITIES = ["low", "medium", "high"];
var STATUS_LABELS = {
  "todo": "Todo",
  "in-progress": "In Progress",
  "done": "Done"
};
var PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High"
};

export {
  takeUntilDestroyed,
  TaskService,
  TASK_STATUSES,
  TASK_PRIORITIES,
  STATUS_LABELS,
  PRIORITY_LABELS
};
/*! Bundled license information:

@angular/core/fesm2022/rxjs-interop.mjs:
  (**
   * @license Angular v18.2.14
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=chunk-CYFRCBNE.js.map
