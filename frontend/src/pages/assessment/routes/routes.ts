import { requireRouteParam } from "@/router";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "",
		redirectTo: "/",
		pathMatch: "full",
	},
	{
		path: ":participantType",
		loadComponent: () => import("@/pages/assessment/pages/intro/intro"),
		canActivate: [requireRouteParam("participantType", "/")],
	},
	{
		path: ":participantType/:section",
		loadComponent: () => import("@/pages/assessment/pages/section/section"),
		canActivate: [requireRouteParam(["participantType", "section"], "/")],
	},
	{
		path: "result",
		loadComponent: () => import("@/pages/assessment/pages/assessment-result/assessment-result"),
	},
	{
		path: "recommendation",
		loadComponent: () => import("@/pages/assessment/pages/assessment-recommendation/assessment-recommendation"),
	},
	{
		path: "about-assessment",
		loadComponent: () => import("@/pages/assessment/pages/about-assessment/about-assessment"),
	},
];
