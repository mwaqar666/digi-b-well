export { noSectionRedirect, resetAssessmentResolver, sectionResolver } from "./resolvers";

import type { Routes } from "@angular/router";

export default [
	{
		path: "",
		loadComponent: () => import("@/assessment/pages/questionnaire/questionnaire"),
	},
	{
		path: "result",
		loadComponent: () => import("@/assessment/pages/assessment-result/assessment-result"),
	},
] satisfies Routes;
