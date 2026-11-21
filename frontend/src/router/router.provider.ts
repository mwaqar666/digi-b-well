import { provideRouter, withComponentInputBinding } from "@angular/router";

import { participantTypeStateResolver } from "@/api/resolvers";

import type { Routes } from "@angular/router";

const routes: Routes = [
	{
		path: "",
		loadComponent: () => import("@/pages/home/home"),
		resolve: {
			participantTypeState: participantTypeStateResolver,
		},
	},
	{
		path: "assessment-tool",
		loadComponent: () => import("@/pages/assessment-tool/assessment-tool"),
		loadChildren: () => import("@/pages/assessment-tool/routes").then((m) => m.AssessmentRoutes),
	},
];

export const routerProvider = provideRouter(routes, withComponentInputBinding());
