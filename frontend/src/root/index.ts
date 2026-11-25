import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "@angular/core";

import { provideApi } from "@/api";
import { provideCache } from "@/cache";
import { provideAppRouter } from "@/router";
import { provideAppStore } from "@/store";

import type { ApplicationConfig } from "@angular/core";

export { Root } from "./root";

export const rootConfig: ApplicationConfig = {
	providers: [
		// Application-wide providers go here
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		provideCache(),
		provideAppRouter(),
		provideApi(),
		provideAppStore(),
	],
};
