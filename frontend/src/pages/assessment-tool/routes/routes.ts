import { participantTypeStateResolver, sectionStateResolver } from "@/api/resolvers";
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
		loadComponent: () => import("@/pages/assessment-tool/pages/tool-intro/tool-intro"),
		canActivate: [requireRouteParam("participantType", "/")],
		resolve: {
			sectionState: sectionStateResolver,
			participantTypeState: participantTypeStateResolver,
		},
	},
	{
		path: ":participantType/:section",
		loadComponent: () => import("@/pages/assessment-tool/pages/assessment-section/assessment-section"),
		resolve: {
			sectionState: sectionStateResolver,
		},
	},
	{
		path: "result",
		loadComponent: () => import("@/pages/assessment-tool/pages/assessment-result/assessment-result"),
	},
	{
		path: "recommendation",
		loadComponent: () => import("@/pages/assessment-tool/pages/assessment-recommendation/assessment-recommendation"),
	},
	{
		path: "about-assessment",
		loadComponent: () => import("@/pages/assessment-tool/pages/about-assessment/about-assessment"),
	},
];
