import {
  STATUS_LABELS
} from "./chunk-2TAVAZAK.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-YGPJCXU2.js";

// src/app/shared/status-badge/status-badge.component.ts
var StatusBadgeComponent = class _StatusBadgeComponent {
  status;
  get label() {
    return STATUS_LABELS[this.status];
  }
  static \u0275fac = function StatusBadgeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StatusBadgeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusBadgeComponent, selectors: [["app-status-badge"]], inputs: { status: "status" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 2, consts: [[1, "badge"]], template: function StatusBadgeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "span", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275attribute("data-status", ctx.status);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.label);
    }
  }, styles: ["\n\n.badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.15rem 0.55rem;\n  border-radius: 999px;\n  font-size: 0.78rem;\n  font-weight: 500;\n  border: 1px solid transparent;\n}\n.badge[data-status=todo][_ngcontent-%COMP%] {\n  background: #eef0f3;\n  color: var(--status-todo);\n  border-color: #d8dde3;\n}\n.badge[data-status=in-progress][_ngcontent-%COMP%] {\n  background: #fff5e0;\n  color: var(--status-in-progress);\n  border-color: #f1d99b;\n}\n.badge[data-status=done][_ngcontent-%COMP%] {\n  background: #e6f4ea;\n  color: var(--status-done);\n  border-color: #b7dec1;\n}\n/*# sourceMappingURL=status-badge.component.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusBadgeComponent, { className: "StatusBadgeComponent", filePath: "src\\app\\shared\\status-badge\\status-badge.component.ts", lineNumber: 29 });
})();

export {
  StatusBadgeComponent
};
//# sourceMappingURL=chunk-OWYRB4U6.js.map
