import type { HttpAdapterConfig, IndexedDbAdapterConfig, WebStorageAdapterConfig } from "@/cache/adapters";
import type { Key } from "@/types";

export interface AppEnv {
	readonly production: boolean;
	readonly apiUrl: string;
	readonly cache: {
		readonly ttlMs: number;
		readonly adapter: Key<AppEnv["cache"]["adapters"]>;
		readonly adapters: {
			readonly localStorage: WebStorageAdapterConfig;
			readonly sessionStorage: WebStorageAdapterConfig;
			readonly indexedDb: IndexedDbAdapterConfig;
			readonly http: HttpAdapterConfig;
		};
	};
}
