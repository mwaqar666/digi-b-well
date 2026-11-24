import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";

import { environment } from "@/environment";
import { HttpCacheAdapter, IndexedDbCacheAdapter, WebStorageCacheAdapter } from "./adapters";
import { CACHE_ADAPTER } from "./cache.models";

import type { HttpAdapterConfig, IndexedDbAdapterConfig, WebStorageAdapterConfig } from "./adapters";
import type { CacheAdapterFeature } from "./cache.models";

export const withLocalStorageAdapter = (options?: Partial<WebStorageAdapterConfig>): CacheAdapterFeature => {
	return {
		kind: "adapter",
		providers: [
			{
				provide: CACHE_ADAPTER,
				useFactory: () => {
					const config: WebStorageAdapterConfig = {
						...environment.cache.adapters.localStorage,
						...options,
					};

					return new WebStorageCacheAdapter(config);
				},
			},
		],
	};
};

export const withSessionStorageAdapter = (options?: Partial<WebStorageAdapterConfig>): CacheAdapterFeature => {
	return {
		kind: "adapter",
		providers: [
			{
				provide: CACHE_ADAPTER,
				useFactory: () => {
					const config: WebStorageAdapterConfig = {
						...environment.cache.adapters.sessionStorage,
						...options,
					};

					return new WebStorageCacheAdapter(config);
				},
			},
		],
	};
};

export const withIndexedDbAdapter = (options?: Partial<IndexedDbAdapterConfig>): CacheAdapterFeature => {
	return {
		kind: "adapter",
		providers: [
			{
				provide: CACHE_ADAPTER,
				useFactory: () => {
					const config: IndexedDbAdapterConfig = {
						...environment.cache.adapters.indexedDb,
						...options,
					};

					return new IndexedDbCacheAdapter(config);
				},
			},
		],
	};
};

export const withHttpAdapter = (options?: Partial<HttpAdapterConfig>): CacheAdapterFeature => {
	return {
		kind: "adapter",
		providers: [
			{
				provide: CACHE_ADAPTER,
				useFactory: () => {
					const config: HttpAdapterConfig = {
						...environment.cache.adapters.http,
						...options,
					};

					const http = inject(HttpClient);

					return new HttpCacheAdapter(http, config);
				},
			},
		],
	};
};
