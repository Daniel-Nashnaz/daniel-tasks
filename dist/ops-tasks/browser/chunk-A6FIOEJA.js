import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-H7W3NUHI.js";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  TASK_PRIORITIES,
  TASK_STATUSES,
  TaskService,
  takeUntilDestroyed
} from "./chunk-2TAVAZAK.js";
import {
  ActivatedRoute,
  CommonModule,
  DestroyRef,
  Router,
  RouterLink,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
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

// src/app/features/tasks/task-form/task-form.component.ts
function TaskFormComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function TaskFormComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function TaskFormComponent_Conditional_5_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Title is required. ");
  }
}
function TaskFormComponent_Conditional_5_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" At least ", ctx_r1.title.errors["minlength"].requiredLength, " characters. ");
  }
}
function TaskFormComponent_Conditional_5_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Too long. ");
  }
}
function TaskFormComponent_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 8);
    \u0275\u0275template(1, TaskFormComponent_Conditional_5_Conditional_6_Conditional_1_Template, 1, 0)(2, TaskFormComponent_Conditional_5_Conditional_6_Conditional_2_Template, 1, 1)(3, TaskFormComponent_Conditional_5_Conditional_6_Conditional_3_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.title.errors["required"] ? 1 : ctx_r1.title.errors["minlength"] ? 2 : ctx_r1.title.errors["maxlength"] ? 3 : -1);
  }
}
function TaskFormComponent_Conditional_5_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 8);
    \u0275\u0275text(1, "Description is too long.");
    \u0275\u0275elementEnd();
  }
}
function TaskFormComponent_Conditional_5_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", s_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.statusLabels[s_r3]);
  }
}
function TaskFormComponent_Conditional_5_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", p_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.priorityLabels[p_r4]);
  }
}
function TaskFormComponent_Conditional_5_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 8);
    \u0275\u0275text(1, "Due date can't be in the past.");
    \u0275\u0275elementEnd();
  }
}
function TaskFormComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, TaskFormComponent_Conditional_5_Conditional_0_Template, 2, 1, "div", 3);
    \u0275\u0275elementStart(1, "form", 4);
    \u0275\u0275listener("ngSubmit", function TaskFormComponent_Conditional_5_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275elementStart(2, "div", 5)(3, "label", 6);
    \u0275\u0275text(4, "Title *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 7);
    \u0275\u0275template(6, TaskFormComponent_Conditional_5_Conditional_6_Template, 4, 1, "small", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 5)(8, "label", 9);
    \u0275\u0275text(9, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "textarea", 10);
    \u0275\u0275template(11, TaskFormComponent_Conditional_5_Conditional_11_Template, 2, 0, "small", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 11)(13, "div", 5)(14, "label", 12);
    \u0275\u0275text(15, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 13);
    \u0275\u0275repeaterCreate(17, TaskFormComponent_Conditional_5_For_18_Template, 2, 2, "option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 5)(20, "label", 15);
    \u0275\u0275text(21, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "select", 16);
    \u0275\u0275repeaterCreate(23, TaskFormComponent_Conditional_5_For_24_Template, 2, 2, "option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 11)(26, "div", 5)(27, "label", 17);
    \u0275\u0275text(28, "Assignee");
    \u0275\u0275elementEnd();
    \u0275\u0275element(29, "input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 5)(31, "label", 19);
    \u0275\u0275text(32, "Due date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "input", 20);
    \u0275\u0275template(34, TaskFormComponent_Conditional_5_Conditional_34_Template, 2, 0, "small", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 21)(36, "button", 22);
    \u0275\u0275listener("click", function TaskFormComponent_Conditional_5_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(37, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 23);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.error() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.title.touched && ctx_r1.title.errors ? 6 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.description.touched && (ctx_r1.description.errors == null ? null : ctx_r1.description.errors["maxlength"]) ? 11 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.statuses);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.priorities);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(ctx_r1.dueDate.touched && (ctx_r1.dueDate.errors == null ? null : ctx_r1.dueDate.errors["pastDate"]) ? 34 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? "Saving\u2026" : ctx_r1.editingId() ? "Save changes" : "Create task", " ");
  }
}
var TaskFormComponent = class _TaskFormComponent {
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  router = inject(Router);
  taskService = inject(TaskService);
  destroyRef = inject(DestroyRef);
  statuses = TASK_STATUSES;
  priorities = TASK_PRIORITIES;
  statusLabels = STATUS_LABELS;
  priorityLabels = PRIORITY_LABELS;
  editingId = signal(null);
  loading = signal(false);
  saving = signal(false);
  error = signal(null);
  form = this.fb.nonNullable.group({
    title: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    description: ["", [Validators.maxLength(2e3)]],
    status: this.fb.nonNullable.control("todo", Validators.required),
    priority: this.fb.nonNullable.control("medium", Validators.required),
    assignee: ["", [Validators.maxLength(60)]],
    dueDate: this.fb.nonNullable.control("", { validators: [futureOrTodayValidator] })
  });
  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = params.get("id");
      if (!id) {
        this.editingId.set(null);
        return;
      }
      this.editingId.set(id);
      this.loading.set(true);
      this.taskService.getById(id).subscribe({
        next: (t) => {
          this.form.patchValue({
            title: t.title,
            description: t.description,
            status: t.status,
            priority: t.priority,
            assignee: t.assignee,
            dueDate: t.dueDate ? t.dueDate.slice(0, 10) : ""
          });
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set(err?.message ?? "Could not load task");
        }
      });
    });
  }
  get title() {
    return this.form.controls.title;
  }
  get description() {
    return this.form.controls.description;
  }
  get assignee() {
    return this.form.controls.assignee;
  }
  get dueDate() {
    return this.form.controls.dueDate;
  }
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = {
      title: raw.title.trim(),
      description: raw.description.trim(),
      status: raw.status,
      priority: raw.priority,
      assignee: raw.assignee.trim(),
      dueDate: raw.dueDate ? new Date(raw.dueDate).toISOString() : null
    };
    this.saving.set(true);
    this.error.set(null);
    const id = this.editingId();
    const op$ = id ? this.taskService.update(id, payload) : this.taskService.create(payload);
    op$.subscribe({
      next: (task) => {
        this.saving.set(false);
        this.router.navigate(["/tasks", task.id]);
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err?.message ?? "Save failed");
      }
    });
  }
  cancel() {
    const id = this.editingId();
    this.router.navigate(id ? ["/tasks", id] : ["/tasks"]);
  }
  static \u0275fac = function TaskFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TaskFormComponent, selectors: [["app-task-form"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 2, consts: [["routerLink", "/tasks", 1, "back"], [1, "state"], ["novalidate", "", 1, "card", 3, "formGroup"], [1, "alert", "alert-error"], ["novalidate", "", 1, "card", 3, "ngSubmit", "formGroup"], [1, "field"], ["for", "title"], ["id", "title", "type", "text", "formControlName", "title", "autocomplete", "off"], [1, "field-error"], ["for", "description"], ["id", "description", "formControlName", "description", "rows", "4"], [1, "row"], ["for", "status"], ["id", "status", "formControlName", "status"], [3, "value"], ["for", "priority"], ["id", "priority", "formControlName", "priority"], ["for", "assignee"], ["id", "assignee", "type", "text", "formControlName", "assignee", "autocomplete", "off"], ["for", "dueDate"], ["id", "dueDate", "type", "date", "formControlName", "dueDate"], [1, "form-actions"], ["type", "button", 3, "click", "disabled"], ["type", "submit", 1, "btn-primary", 3, "disabled"]], template: function TaskFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "a", 0);
      \u0275\u0275text(1, "\u2190 All tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "h1");
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, TaskFormComponent_Conditional_4_Template, 2, 0, "div", 1)(5, TaskFormComponent_Conditional_5_Template, 40, 8, "form", 2);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.editingId() ? "Edit task" : "New task");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 4 : 5);
    }
  }, dependencies: [CommonModule, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n.back[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-bottom: 0.75rem;\n  text-decoration: none;\n  color: var(--fg-muted);\n}\n.back[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\nh1[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  font-size: 1.4rem;\n}\n.row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n@media (max-width: 540px) {\n  .row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n  margin-top: 0.5rem;\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 0.6rem 0.8rem;\n  border-radius: 6px;\n  margin-bottom: 1rem;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: #fdeceb;\n  color: var(--danger);\n  border: 1px solid #f5c2bd;\n}\n.state[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  padding: 2rem;\n  text-align: center;\n  color: var(--fg-muted);\n}\n/*# sourceMappingURL=task-form.component.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TaskFormComponent, { className: "TaskFormComponent", filePath: "src\\app\\features\\tasks\\task-form\\task-form.component.ts", lineNumber: 33 });
})();
function futureOrTodayValidator(control) {
  const value = control.value;
  if (!value)
    return null;
  const picked = new Date(value);
  if (Number.isNaN(picked.getTime()))
    return { invalidDate: true };
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return picked.getTime() >= today.getTime() ? null : { pastDate: true };
}
export {
  TaskFormComponent
};
//# sourceMappingURL=chunk-A6FIOEJA.js.map
