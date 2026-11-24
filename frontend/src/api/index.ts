import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { makeEnvironmentProviders } from "@angular/core";

import { environment } from "@/environment";
import { ApiBaseUrlInjectionToken, apiFormatInterceptor, baseUrlInterceptor, retryInterceptor } from "./interceptors";

import type { EnvironmentProviders } from "@angular/core";

export { ApiError, ApiValidationError } from "./errors";
export type {
	ApiErrorPayload,
	ApiErrorResponse,
	ApiResponse,
	ApiSuccessfulResponse,
	ApiValidationErrorPayload,
	CachedFeature,
	CachedFeatureModel,
	CachedFeatureOptions,
	CachedFetcher,
	CachedFetchOptions,
	CachedSelectors,
	CachedStateMap,
	CacheOptions,
	FetchCall,
	RetryPolicy,
	StateDeps,
} from "./interfaces";
export { createCachedFeature } from "./operators";
export { questionsResolver, sectionsResolver } from "./resolvers";

export const provideApi = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Apis here
		{ provide: ApiBaseUrlInjectionToken, useValue: environment.apiUrl },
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
