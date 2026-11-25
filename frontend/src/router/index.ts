import { makeEnvironmentProviders } from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { lazyProvider } from "@ngxs/store";

import type { EnvironmentProviders } from "@angular/core";
import type { Routes } from "@angular/router";

const routes: Routes = [
	{
		path: "",
		loadComponent: () => import("@/home/home"),
	},
	{
		path: "assessment",
		loadComponent: () => import("@/assessment/assessment"),
		loadChildren: () => import("@/assessment/routes"),
		canActivate: [lazyProvider(() => import("@/assessment/states"))],
	},
];

export const provideAppRouter = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Router here
		provideRouter(routes, withComponentInputBinding()),
	]);
};
