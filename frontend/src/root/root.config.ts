import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "@angular/core";

import { provideApi } from "@/api";
import { provideAppRouter } from "@/router";
import { provideAppStore } from "@/store";

import type { ApplicationConfig } from "@angular/core";

export const rootConfig: ApplicationConfig = {
	providers: [
		// Application-wide providers go here
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		provideAppRouter(),
		provideApi(),
		provideAppStore(),
	],
};
