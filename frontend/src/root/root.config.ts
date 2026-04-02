import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";

import { Home } from "@/pages";

import type { ApplicationConfig } from "@angular/core";
import type { Routes } from "@angular/router";

const routes: Routes = [
	{
		path: "",
		component: Home,
	},
	{
		path: "assessment-tool",
		loadComponent: () => import("@/pages").then((m) => m.AssessmentTool),
		loadChildren: () => import("@/pages/assessment-tool/routes").then((m) => m.AssessmentRoutes),
	},
];

export const rootConfig: ApplicationConfig = {
	providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), provideRouter(routes, withComponentInputBinding())],
};
