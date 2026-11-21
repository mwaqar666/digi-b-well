import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "@angular/core";

import { apiProviders } from "@/api/providers";
import { routerProvider } from "@/router";
import { storeProvider } from "@/store";

import type { ApplicationConfig } from "@angular/core";

export const rootConfig: ApplicationConfig = {
	providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection(), routerProvider, ...apiProviders, storeProvider],
};
