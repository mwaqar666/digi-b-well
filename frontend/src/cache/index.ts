import { makeEnvironmentProviders } from "@angular/core";

import { HttpAdapter, IndexedDbAdapter, WebStorageAdapter } from "./adapters";
import { CacheService } from "./service";

import type { EnvironmentProviders } from "@angular/core";

export const provideCache = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Cache services and providers go here
		WebStorageAdapter,
		HttpAdapter,
		IndexedDbAdapter,
		CacheService,
	]);
};
