import {
  StatusBadgeComponent
} from "./chunk-Y7MOOIQG.js";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  TaskService,
  takeUntilDestroyed
} from "./chunk-CYFRCBNE.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
  DestroyRef,
  Router,
  RouterLink,
  inject,
  signal,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-YGPJCXU2.js";

// src/app/features/tasks/task-detail/task-detail.component.ts
var _c0 = (a0) => ["/tasks", a0, "edit"];
function TaskDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function TaskDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "a", 2);
    \u0275\u0275text(3, "Back to list");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function TaskDetailComponent_Conditional_2_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3.description);
  }
}
function TaskDetailComponent_Conditional_2_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "No description provided.");
    \u0275\u0275elementEnd();
  }
}
function TaskDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 3);
    \u0275\u0275text(1, "\u2190 All tasks");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "article", 4)(3, "header", 5)(4, "div")(5, "h1");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 6);
    \u0275\u0275element(8, "app-status-badge", 7);
    \u0275\u0275elementStart(9, "span", 8);
    \u0275\u0275text(10, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 9);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 10)(14, "a", 11);
    \u0275\u0275text(15, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 12);
    \u0275\u0275listener("click", function TaskDetailComponent_Conditional_2_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.delete());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "dl", 13)(19, "dt");
    \u0275\u0275text(20, "Assignee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "dd");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "dt");
    \u0275\u0275text(24, "Due date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "dd");
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dt");
    \u0275\u0275text(29, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "dd");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "dt");
    \u0275\u0275text(34, "Last updated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "dd");
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "section", 14)(39, "h2");
    \u0275\u0275text(40, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, TaskDetailComponent_Conditional_2_Conditional_41_Template, 2, 1, "p")(42, TaskDetailComponent_Conditional_2_Conditional_42_Template, 2, 0, "p", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("status", t_r3.status);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-priority", t_r3.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.priorityLabels[t_r3.priority], " priority ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(21, _c0, t_r3.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.deleting());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.deleting() ? "Deleting\u2026" : "Delete", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3.assignee || "Unassigned");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3.dueDate ? \u0275\u0275pipeBind2(27, 12, t_r3.dueDate, "mediumDate") : "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(32, 15, t_r3.createdAt, "medium"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(37, 18, t_r3.updatedAt, "medium"));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(t_r3.description ? 41 : 42);
  }
}
var TaskDetailComponent = class _TaskDetailComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  taskService = inject(TaskService);
  destroyRef = inject(DestroyRef);
  statusLabels = STATUS_LABELS;
  priorityLabels = PRIORITY_LABELS;
  task = signal(null);
  loading = signal(true);
  error = signal(null);
  deleting = signal(false);
  constructor() {
    this.route.paramMap.pipe(switchMap((params) => this.taskService.getById(params.get("id"))), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (task) => {
        this.task.set(task);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.message ?? "Could not load task");
      }
    });
  }
  delete() {
    const current = this.task();
    if (!current)
      return;
    if (!confirm(`Delete "${current.title}"?`))
      return;
    this.deleting.set(true);
    this.taskService.remove(current.id).subscribe({
      next: () => this.router.navigate(["/tasks"]),
      error: (err) => {
        this.deleting.set(false);
        this.error.set(err?.message ?? "Failed to delete");
      }
    });
  }
  static \u0275fac = function TaskDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TaskDetailComponent, selectors: [["app-task-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 2, consts: [[1, "state"], [1, "alert", "alert-error"], ["routerLink", "/tasks"], ["routerLink", "/tasks", 1, "back"], [1, "card", "detail"], [1, "detail-head"], [1, "muted"], [3, "status"], [1, "dot"], [1, "priority"], [1, "actions"], [1, "btn-outline", 3, "routerLink"], ["type", "button", 1, "btn-danger", 3, "click", "disabled"], [1, "detail-grid"], [1, "detail-description"]], template: function TaskDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, TaskDetailComponent_Conditional_0_Template, 2, 0, "div", 0)(1, TaskDetailComponent_Conditional_1_Template, 4, 1, "div", 1)(2, TaskDetailComponent_Conditional_2_Template, 43, 23);
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275conditional(ctx.loading() ? 0 : ctx.error() ? 1 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_1_0 = !ctx.loading() && !ctx.error() && ctx.task()) ? 2 : -1, tmp_1_0);
    }
  }, dependencies: [CommonModule, DatePipe, RouterLink, StatusBadgeComponent], styles: ["\n\n.back[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-bottom: 0.75rem;\n  text-decoration: none;\n  color: var(--fg-muted);\n}\n.back[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.detail-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1.25rem;\n}\n.detail-head[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.35rem;\n  font-size: 1.4rem;\n}\n.detail-head[_ngcontent-%COMP%]   .muted[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.9rem;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: max-content 1fr;\n  gap: 0.4rem 1rem;\n  margin: 0 0 1.5rem;\n  font-size: 0.95rem;\n}\n.detail-grid[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--fg-muted);\n}\n.detail-grid[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.detail-description[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  margin: 0 0 0.4rem;\n}\n.detail-description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.priority[data-priority=high][_ngcontent-%COMP%] {\n  color: var(--priority-high);\n  font-weight: 500;\n}\n.priority[data-priority=medium][_ngcontent-%COMP%] {\n  color: var(--priority-medium);\n}\n.priority[data-priority=low][_ngcontent-%COMP%] {\n  color: var(--priority-low);\n}\n.dot[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.alert-error[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  margin-left: 0.5rem;\n}\n.state[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  padding: 2rem;\n  text-align: center;\n  color: var(--fg-muted);\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.8rem;\n  border-radius: 6px;\n  margin-bottom: 1rem;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: #fdeceb;\n  color: var(--danger);\n  border: 1px solid #f5c2bd;\n}\n/*# sourceMappingURL=task-detail.component.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TaskDetailComponent, { className: "TaskDetailComponent", filePath: "src\\app\\features\\tasks\\task-detail\\task-detail.component.ts", lineNumber: 23 });
})();
export {
  TaskDetailComponent
};
//# sourceMappingURL=chunk-T5ENFXQE.js.map
