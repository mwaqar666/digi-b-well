import { ToolIntro } from "@/pages/assessment-tool/pages";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "",
		component: ToolIntro,
	},
	{
		path: "section/:sectionId",
		loadComponent: () => import("@/pages/assessment-tool/pages").then((m) => m.AssessmentSection),
	},
	{
		path: "result",
		loadComponent: () => import("@/pages/assessment-tool/pages").then((m) => m.AssessmentResult),
	},
	{
		path: "recommendation",
		loadComponent: () => import("@/pages/assessment-tool/pages").then((m) => m.AssessmentRecommendation),
	},
	{
		path: "about-assessment",
		loadComponent: () => import("@/pages/assessment-tool/pages").then((m) => m.AboutAssessment),
	},
];
