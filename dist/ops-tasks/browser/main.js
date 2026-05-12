import {
  RouterLink,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  provideZoneChangeDetection,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-YGPJCXU2.js";

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "tasks"
  },
  {
    path: "tasks",
    loadComponent: () => import("./chunk-72EZO4J7.js").then((m) => m.TaskListComponent)
  },
  {
    path: "tasks/new",
    loadComponent: () => import("./chunk-A6FIOEJA.js").then((m) => m.TaskFormComponent)
  },
  {
    path: "tasks/:id",
    loadComponent: () => import("./chunk-5UVTD5NY.js").then((m) => m.TaskDetailComponent)
  },
  {
    path: "tasks/:id/edit",
    loadComponent: () => import("./chunk-A6FIOEJA.js").then((m) => m.TaskFormComponent)
  },
  { path: "**", redirectTo: "tasks" }
];

// src/app/app.config.ts
var appConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 11, vars: 0, consts: [[1, "app-shell"], [1, "app-header"], ["routerLink", "/tasks", 1, "brand"], [1, "nav"], ["routerLink", "/tasks"], ["routerLink", "/tasks/new", 1, "btn-primary"], [1, "app-main"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2);
      \u0275\u0275text(3, "Daniel Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "nav", 3)(5, "a", 4);
      \u0275\u0275text(6, "Tasks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "a", 5);
      \u0275\u0275text(8, "New task");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "main", 6);
      \u0275\u0275element(10, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [RouterOutlet, RouterLink], styles: ["\n\n.app-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n.app-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.85rem 1.75rem;\n  background: rgba(255, 255, 255, 0.85);\n  backdrop-filter: saturate(150%) blur(6px);\n  border-bottom: 1px solid var(--border);\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n.brand[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 1.05rem;\n  color: var(--fg);\n  text-decoration: none;\n  letter-spacing: -0.01em;\n}\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n.nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--fg-muted);\n  text-decoration: none;\n  padding: 0.4rem 0.8rem;\n  border-radius: 6px;\n  font-weight: 500;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: var(--surface-hover);\n  color: var(--fg);\n}\n.nav[_ngcontent-%COMP%]   a.btn-primary[_ngcontent-%COMP%] {\n  background: #000;\n  border-color: #000;\n  color: #fff;\n  padding: 0.45rem 0.95rem;\n}\n.nav[_ngcontent-%COMP%]   a.btn-primary[_ngcontent-%COMP%]:hover {\n  background: #1a1a1a;\n  border-color: #1a1a1a;\n  color: #fff;\n}\n.app-main[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 2rem 1.5rem;\n  max-width: 1080px;\n  width: 100%;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 11 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
