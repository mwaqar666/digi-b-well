import { AboutAssessment, AssessmentRecommendation, AssessmentResult, AssessmentSection, ToolIntro } from "@/pages/assessment-tool/pages";

import type { Routes } from "@angular/router";

export const AssessmentRoutes: Routes = [
	{
		path: "",
		component: ToolIntro,
	},
	{
		path: "section/:sectionId",
		component: AssessmentSection,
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
