export { noSectionRedirect, resetAssessmentResolver, sectionResolver } from "./resolvers";

import type { Routes } from "@angular/router";

export default [
	{
		path: "",
		redirectTo: "/",
		pathMatch: "full",
	},
	{
		path: ":participantType",
		loadComponent: () => import("@/assessment/pages/intro/intro"),
	},
	{
		path: ":participantType/:section",
		loadComponent: () => import("@/assessment/pages/section/section"),
	},
	{
		path: "result",
		loadComponent: () => import("@/assessment/pages/assessment-result/assessment-result"),
	},
	{
		path: "recommendation",
		loadComponent: () => import("@/assessment/pages/assessment-recommendation/assessment-recommendation"),
	},
	{
		path: "about-assessment",
		loadComponent: () => import("@/assessment/pages/about-assessment/about-assessment"),
	},
] satisfies Routes;
