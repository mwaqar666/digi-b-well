import { participantTypeStateResolver, sectionStateResolver } from "@/api/resolvers";
import { AssessmentSection, ToolIntro } from "@/pages/assessment-tool/pages";
import { requireRouteParam } from "@/router";
import { sectionResolver } from "./resolvers";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "",
		redirectTo: "/",
		pathMatch: "full",
	},
	{
		path: ":participantType",
		component: ToolIntro,
		canActivate: [requireRouteParam("participantType")],
		resolve: {
			participantTypeState: participantTypeStateResolver,
		},
	},
	{
		path: ":participantType/:section",
		component: AssessmentSection,
		resolve: {
			sectionState: sectionStateResolver,
		},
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
