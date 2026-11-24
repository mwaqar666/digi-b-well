import { makeEnvironmentProviders } from "@angular/core";

import { environment } from "@/environment";
import { withHttpAdapter, withIndexedDbAdapter, withLocalStorageAdapter, withSessionStorageAdapter } from "./features";
import { CACHE_CONFIG } from "./models";
import { CacheService } from "./service";

import type { EnvironmentProviders } from "@angular/core";

import type { CacheAdapterFeature, CacheConfig } from "./models";

const loadCacheAdapter = (): CacheAdapterFeature => {
	switch (environment.cache.adapter) {
		case "sessionStorage":
			return withSessionStorageAdapter();
		case "indexedDb":
			return withIndexedDbAdapter();
		case "http":
			return withHttpAdapter();
		case "localStorage":
		default:
			return withLocalStorageAdapter();
	}
};

export const provideCache = (): EnvironmentProviders => {
	const cacheConfig: CacheConfig = {
		ttlMs: environment.cache.ttlMs,
	};

	const cacheAdapter = loadCacheAdapter();

	return makeEnvironmentProviders([{ provide: CACHE_CONFIG, useValue: cacheConfig }, ...cacheAdapter.providers, CacheService]);
};
