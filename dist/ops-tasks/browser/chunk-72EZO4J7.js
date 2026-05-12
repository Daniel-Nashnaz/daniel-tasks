import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  NgControlStatus,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-H7W3NUHI.js";
import {
  StatusBadgeComponent
} from "./chunk-OWYRB4U6.js";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  TASK_STATUSES,
  TaskService,
  takeUntilDestroyed
} from "./chunk-2TAVAZAK.js";
import {
  CommonModule,
  DatePipe,
  DestroyRef,
  RouterLink,
  combineLatest,
  inject,
  signal,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-YGPJCXU2.js";

// src/app/features/tasks/task-list/task-list.component.ts
var _c0 = (a0) => ["/tasks", a0];
function TaskListComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", s_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabels[s_r1]);
  }
}
function TaskListComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function TaskListComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, "Loading tasks\u2026");
    \u0275\u0275elementEnd();
  }
}
function TaskListComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "p");
    \u0275\u0275text(2, "No tasks match the current filters.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 1);
    \u0275\u0275text(4, "Create the first one");
    \u0275\u0275elementEnd()();
  }
}
function TaskListComponent_Conditional_24_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Due ", \u0275\u0275pipeBind2(4, 1, task_r4.dueDate, "mediumDate"), "");
  }
}
function TaskListComponent_Conditional_24_For_2_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", s_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabels[s_r5]);
  }
}
function TaskListComponent_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 16)(1, "div", 17)(2, "a", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 19)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 20);
    \u0275\u0275text(8, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 21);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, TaskListComponent_Conditional_24_For_2_Conditional_11_Template, 5, 4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 22);
    \u0275\u0275element(13, "app-status-badge", 23);
    \u0275\u0275elementStart(14, "select", 24);
    \u0275\u0275listener("change", function TaskListComponent_Conditional_24_For_2_Template_select_change_14_listener($event) {
      const task_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onStatusChange(task_r4, $event));
    });
    \u0275\u0275repeaterCreate(15, TaskListComponent_Conditional_24_For_2_For_16_Template, 2, 2, "option", 6, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const task_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(8, _c0, task_r4.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r4.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r4.assignee || "Unassigned");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-priority", task_r4.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.priorityLabels[task_r4.priority], " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(task_r4.dueDate ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("status", task_r4.status);
    \u0275\u0275advance();
    \u0275\u0275property("value", task_r4.status);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.statuses);
  }
}
function TaskListComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 15);
    \u0275\u0275repeaterCreate(1, TaskListComponent_Conditional_24_For_2_Template, 17, 10, "li", 16, \u0275\u0275componentInstance().trackById, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.tasks());
  }
}
var TaskListComponent = class _TaskListComponent {
  taskService = inject(TaskService);
  destroyRef = inject(DestroyRef);
  statuses = TASK_STATUSES;
  statusLabels = STATUS_LABELS;
  priorityLabels = PRIORITY_LABELS;
  search = new FormControl("", { nonNullable: true });
  statusFilter = new FormControl("all", { nonNullable: true });
  sortKey = new FormControl("updated-desc", { nonNullable: true });
  loading = signal(true);
  error = signal(null);
  tasks = signal([]);
  constructor() {
    this.taskService.list().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.loading.set(false),
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.message ?? "Failed to load tasks");
      }
    });
    combineLatest([
      this.taskService.all$,
      this.search.valueChanges.pipe(startWith(this.search.value)),
      this.statusFilter.valueChanges.pipe(startWith(this.statusFilter.value)),
      this.sortKey.valueChanges.pipe(startWith(this.sortKey.value))
    ]).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(([tasks, search, status, sort]) => {
      this.tasks.set(applyFilters(tasks, search, status, sort));
    });
  }
  onStatusChange(task, event) {
    const select = event.target;
    const next = select.value;
    if (next === task.status)
      return;
    this.taskService.setStatus(task.id, next).subscribe({
      error: () => {
        select.value = task.status;
        this.error.set("Could not update status. Try again.");
      }
    });
  }
  trackById(_, task) {
    return task.id;
  }
  static \u0275fac = function TaskListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TaskListComponent, selectors: [["app-task-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 25, vars: 5, consts: [[1, "page-header"], ["routerLink", "/tasks/new", 1, "btn-outline"], [1, "filters"], ["type", "search", "placeholder", "Search by title, description, or assignee\u2026", "aria-label", "Search tasks", 3, "formControl"], ["aria-label", "Filter by status", 3, "formControl"], ["value", "all"], [3, "value"], ["aria-label", "Sort tasks", 3, "formControl"], ["value", "updated-desc"], ["value", "updated-asc"], ["value", "title-asc"], ["value", "priority"], [1, "alert", "alert-error"], [1, "state"], [1, "state", "empty"], ["role", "list", 1, "task-list"], [1, "task-row"], [1, "task-main"], [1, "task-title", 3, "routerLink"], [1, "task-meta", "muted"], [1, "dot"], [1, "priority"], [1, "task-controls"], [3, "status"], ["aria-label", "Change status", 3, "change", "value"]], template: function TaskListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "h1");
      \u0275\u0275text(2, "Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "a", 1);
      \u0275\u0275text(4, "New task");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "section", 2);
      \u0275\u0275element(6, "input", 3);
      \u0275\u0275elementStart(7, "select", 4)(8, "option", 5);
      \u0275\u0275text(9, "All statuses");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(10, TaskListComponent_For_11_Template, 2, 2, "option", 6, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "select", 7)(13, "option", 8);
      \u0275\u0275text(14, "Recently updated");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "option", 9);
      \u0275\u0275text(16, "Oldest updated");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "option", 10);
      \u0275\u0275text(18, "Title A\u2013Z");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "option", 11);
      \u0275\u0275text(20, "Priority");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(21, TaskListComponent_Conditional_21_Template, 2, 1, "div", 12)(22, TaskListComponent_Conditional_22_Template, 2, 0, "div", 13)(23, TaskListComponent_Conditional_23_Template, 5, 0, "div", 14)(24, TaskListComponent_Conditional_24_Template, 3, 0, "ul", 15);
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("formControl", ctx.search);
      \u0275\u0275advance();
      \u0275\u0275property("formControl", ctx.statusFilter);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.statuses);
      \u0275\u0275advance(2);
      \u0275\u0275property("formControl", ctx.sortKey);
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.error() ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 22 : ctx.tasks().length === 0 ? 23 : 24);
    }
  }, dependencies: [CommonModule, DatePipe, ReactiveFormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, FormControlDirective, RouterLink, StatusBadgeComponent], styles: ["\n\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1rem;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n}\n.filters[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 180px 200px;\n  gap: 0.6rem;\n  margin-bottom: 1rem;\n}\n@media (max-width: 640px) {\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.8rem;\n  border-radius: 6px;\n  margin-bottom: 1rem;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: #fdeceb;\n  color: var(--danger);\n  border: 1px solid #f5c2bd;\n}\n.state[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  padding: 2rem;\n  text-align: center;\n  color: var(--fg-muted);\n}\n.state.empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  align-items: center;\n}\n.task-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.task-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n  padding: 0.95rem 1.1rem;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  box-shadow: var(--shadow-sm);\n  transition:\n    border-color 120ms ease,\n    box-shadow 120ms ease,\n    transform 120ms ease;\n}\n.task-row[_ngcontent-%COMP%]:hover {\n  border-color: var(--border-strong);\n  box-shadow: var(--shadow-md);\n}\n.task-main[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.task-title[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--fg);\n  text-decoration: none;\n  display: inline-block;\n  letter-spacing: -0.005em;\n}\n.task-title[_ngcontent-%COMP%]:hover {\n  color: var(--accent);\n  text-decoration: underline;\n}\n.task-meta[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 0.85rem;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  align-items: center;\n}\n.dot[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.priority[data-priority=high][_ngcontent-%COMP%] {\n  color: var(--priority-high);\n  font-weight: 500;\n}\n.priority[data-priority=medium][_ngcontent-%COMP%] {\n  color: var(--priority-medium);\n}\n.priority[data-priority=low][_ngcontent-%COMP%] {\n  color: var(--priority-low);\n}\n.task-controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n  flex-shrink: 0;\n}\n.task-controls[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: auto;\n  padding: 0.3rem 0.5rem;\n}\n/*# sourceMappingURL=task-list.component.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TaskListComponent, { className: "TaskListComponent", filePath: "src\\app\\features\\tasks\\task-list\\task-list.component.ts", lineNumber: 30 });
})();
function applyFilters(tasks, searchRaw, status, sort) {
  const search = searchRaw.trim().toLowerCase();
  const filtered = tasks.filter((t) => {
    if (status !== "all" && t.status !== status)
      return false;
    if (!search)
      return true;
    return t.title.toLowerCase().includes(search) || t.description.toLowerCase().includes(search) || t.assignee.toLowerCase().includes(search);
  });
  return [...filtered].sort(comparator(sort));
}
function comparator(sort) {
  switch (sort) {
    case "title-asc":
      return (a, b) => a.title.localeCompare(b.title);
    case "updated-asc":
      return (a, b) => a.updatedAt.localeCompare(b.updatedAt);
    case "priority": {
      const rank = { high: 0, medium: 1, low: 2 };
      return (a, b) => rank[a.priority] - rank[b.priority];
    }
    case "updated-desc":
    default:
      return (a, b) => b.updatedAt.localeCompare(a.updatedAt);
  }
}
export {
  TaskListComponent
};
//# sourceMappingURL=chunk-72EZO4J7.js.map
