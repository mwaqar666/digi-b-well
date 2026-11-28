import type { HttpAdapterConfig, IndexedDbAdapterConfig, WebStorageAdapterConfig } from "@/cache/adapters";
import type { Key } from "@/types";

export interface AppEnv {
	readonly production: boolean;
	readonly api: {
		baseUrl: string;
		retryPolicy: {
			maxRetries: number;
			delayMs: number;
		};
		endpoints: {
			languages: string;
			answerOptions: string;
			participantTypes: string;
			sections: string;
			questions: string;
			assessmentSubmit: string;
		};
	};
	readonly cache: {
		readonly ttlMs: number;
		readonly adapter: Key<AppEnv["cache"]["adapters"]>;
		readonly adapters: {
			readonly webStorage: WebStorageAdapterConfig;
			readonly indexedDb: IndexedDbAdapterConfig;
			readonly http: HttpAdapterConfig;
		};
	};
}
