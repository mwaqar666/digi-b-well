import { Home } from "@/pages";

import type { Routes } from "@angular/router";

export const routes: Routes = [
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
