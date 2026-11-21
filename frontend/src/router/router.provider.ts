import { provideRouter, withComponentInputBinding } from "@angular/router";

import { participantTypeStateResolver } from "@/api/resolvers";
import { Home } from "@/pages";

import type { Routes } from "@angular/router";

const routes: Routes = [
	{
		path: "",
		component: Home,
		resolve: {
			participantTypeState: participantTypeStateResolver,
		},
	},
	{
		path: "assessment-tool",
		loadComponent: () => import("@/pages").then((m) => m.AssessmentTool),
		loadChildren: () => import("@/pages/assessment-tool/routes").then((m) => m.AssessmentRoutes),
	},
];

export const routerProvider = provideRouter(routes, withComponentInputBinding());
