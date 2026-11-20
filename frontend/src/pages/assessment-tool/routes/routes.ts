import { ToolIntro } from "@/pages/assessment-tool/pages";
import { noSectionRedirect, resetAssessmentResolver, sectionResolver } from "./resolvers";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "section",
		redirectTo: noSectionRedirect,
		pathMatch: "full",
	},
	{
		path: ":participantType",
		component: ToolIntro,
		resolve: { reset: resetAssessmentResolver },
	},
	{
		path: "section/:sectionId",
		loadComponent: () => import("@/pages/assessment-tool/pages").then((m) => m.AssessmentSection),
		resolve: { section: sectionResolver },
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
