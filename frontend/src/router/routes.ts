import { lazyProvider } from "@ngxs/store";

import type { Routes } from "@angular/router";

export const routes: Routes = [
	{
		path: "",
		loadComponent: () => import("@/home/home"),
		data: { footer: true },
	},
	{
		path: ":participantType",
		loadComponent: () => import("@/assessment/assessment"),
		loadChildren: () => import("@/assessment/routes"),
		canActivate: [lazyProvider(() => import("@/assessment/states"))],
		data: { footer: false },
	},
];
