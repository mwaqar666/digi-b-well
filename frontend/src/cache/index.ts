import { makeEnvironmentProviders } from "@angular/core";

import { environment } from "@/environment";
import { withHttpAdapter, withIndexedDbAdapter, withLocalStorageAdapter, withSessionStorageAdapter } from "./cache.features";
import { CACHE_CONFIG } from "./cache.models";
import { CacheService } from "./cache.service";

import type { EnvironmentProviders } from "@angular/core";

import type { CacheAdapterFeature, CacheConfig } from "./cache.models";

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

export { withHttpAdapter, withIndexedDbAdapter, withLocalStorageAdapter, withSessionStorageAdapter } from "./cache.features";
export type { AdapterConfig, CacheAdapter, CacheAdapterFeature, CacheConfig, CacheEntry, CacheParser } from "./cache.models";
export { CacheService } from "./cache.service";

export const provideCache = (): EnvironmentProviders => {
	const cacheConfig: CacheConfig = {
		ttlMs: environment.cache.ttlMs,
	};

	const cacheAdapter = loadCacheAdapter();

	return makeEnvironmentProviders([{ provide: CACHE_CONFIG, useValue: cacheConfig }, ...cacheAdapter.providers, CacheService]);
};
