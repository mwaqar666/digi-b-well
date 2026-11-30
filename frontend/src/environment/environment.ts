import type { AppEnv } from "./environment.type";

export const environment: AppEnv = {
	production: true,
	api: {
		baseUrl: "https://api.digi-b-well.eu/api",
		retryPolicy: {
			maxRetries: 10,
			delayMs: 1000,
		},
		endpoints: {
			languages: "/language",
			answerOptions: "/answer-option",
			participantTypes: "/participant-type",
			sections: "/section/{participantType}",
			questions: "/question/{participantType}/{section}",
			assessmentSubmit: "/assessment/submit",
		},
	},
	cache: {
		ttlMs: 5 * 60 * 1000, // 5 minutes
		adapter: "webStorage",
		adapters: {
			webStorage: {
				parser: JSON,
				keyPrefix: "rebalance",
				storage: localStorage,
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
