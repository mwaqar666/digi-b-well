import type { Nullable } from "@/types";

export interface CachedStateModel<T> {
	data: T;
	loading: boolean;
	loaded: boolean;
	lastFetched: Nullable<number>;
	error: Nullable<string>;
}

export interface CacheOptions {
	forceRefresh: boolean;
	ttlMs: number; // Default: 5 minutes (use Infinity to never expire)
}
