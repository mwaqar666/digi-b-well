import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "@angular/core";

import { apiProviders } from "@/api/providers";
import { routerProvider, storeProvider } from "@/providers";

import type { ApplicationConfig } from "@angular/core";

export const rootConfig: ApplicationConfig = {
	providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), routerProvider, storeProvider, ...apiProviders],
};
