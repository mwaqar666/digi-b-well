import { AssessmentSection, ToolIntro } from "@/pages/assessment-tool/pages";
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
];
