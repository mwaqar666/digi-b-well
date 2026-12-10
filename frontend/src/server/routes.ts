import { RenderMode } from "@angular/ssr";

import type { ServerRoute } from "@angular/ssr";

export const routes: ServerRoute[] = [
	{
		path: "",
		renderMode: RenderMode.Prerender,
	},
	{
		path: "**",
		renderMode: RenderMode.Client,
	},
];
