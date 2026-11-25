import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { makeEnvironmentProviders } from "@angular/core";

import { apiFormatInterceptor, baseUrlInterceptor, retryInterceptor } from "./interceptors";

import type { EnvironmentProviders } from "@angular/core";

export const provideApi = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Apis here
		provideHttpClient(
			withInterceptors([
				// Register Api interceptors here
				baseUrlInterceptor,
				retryInterceptor,
				apiFormatInterceptor,
			]),
		),
	]);
};
