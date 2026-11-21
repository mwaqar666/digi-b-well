import { inject, makeEnvironmentProviders, provideAppInitializer } from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";

import { participantTypeStateResolver } from "@/api/resolvers";
import { NavigationService } from "./services";

import type { EnvironmentProviders } from "@angular/core";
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

export const provideAppRouter = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Router here
		provideRouter(routes, withComponentInputBinding()),
		provideAppInitializer(() => {
			inject(NavigationService);
		}),
	]);
};
