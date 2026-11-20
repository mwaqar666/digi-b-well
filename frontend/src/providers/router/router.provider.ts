import { provideRouter, type Routes, withComponentInputBinding } from "@angular/router";

import { Home } from "@/pages";

const routes: Routes = [
	{
		path: "",
		component: Home,
	},
	{
		path: "assessment-tool",
		loadComponent: () => import("@/pages").then((m) => m.AssessmentTool),
		loadChildren: () => import("@/pages/assessment-tool/routes").then((m) => m.AssessmentRoutes),
	},
];

export const routerProvider = provideRouter(routes, withComponentInputBinding());
