import { AboutAssessment, AssessmentRecommendation, AssessmentResult, AssessmentSection, ToolIntro } from "@/pages/assessment-tool/pages";
import { sectionResolver } from "@/pages/assessment-tool/routes/resolvers";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "",
		component: ToolIntro,
	},
	{
		path: "section/:sectionId",
		component: AssessmentSection,
		resolve: {
			section: sectionResolver,
		},
	},
	{
		path: "result",
		component: AssessmentResult,
	},
	{
		path: "recommendation",
		component: AssessmentRecommendation,
	},
	{
		path: "about-assessment",
		component: AboutAssessment,
	},
];
