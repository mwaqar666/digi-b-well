import { inject, makeEnvironmentProviders, provideAppInitializer } from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { lazyProvider } from "@ngxs/store";

import { NavigationService } from "./services";

import type { EnvironmentProviders } from "@angular/core";
import type { Routes } from "@angular/router";

const routes: Routes = [
	{
		path: "",
		loadComponent: () => import("@/pages/home/home"),
	},
	{
		path: "assessment",
		loadComponent: () => import("@/pages/assessment/assessment"),
		loadChildren: () => import("@/pages/assessment/routes"),
		canActivate: [lazyProvider(() => import("@/pages/assessment/states"))],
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
