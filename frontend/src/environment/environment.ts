import type { AppEnv } from "./environment.type";

export const environment: AppEnv = {
	production: true,
	apiUrl: "https://api.rebalance.dev",
	cache: {
		ttlMs: 5 * 60 * 1000, // 5 minutes
		adapter: "localStorage",
		adapters: {
			localStorage: {
				parser: JSON,
				keyPrefix: "rebalance",
				storage: window.localStorage,
			},
			sessionStorage: {
				parser: JSON,
				keyPrefix: "rebalance",
				storage: window.sessionStorage,
			},
			indexedDb: {
				parser: JSON,
				keyPrefix: "rebalance",
				dbName: "rebalance-cache",
				storeName: "rebalance-store",
				version: 1,
			},
			http: {
				parser: JSON,
				keyPrefix: "rebalance",
				endpointUrl: "https://api.rebalance.dev/cache",
				headers: {},
				actions: {
					get: { method: "GET", url: "/get" },
					set: { method: "PUT", url: "/set" },
					remove: { method: "DELETE", url: "/remove" },
					clear: { method: "DELETE", url: "/clear" },
				},
			},
		},
	},
};
