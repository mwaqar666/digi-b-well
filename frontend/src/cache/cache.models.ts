import { InjectionToken } from "@angular/core";

import type { Provider } from "@angular/core";

import type { Asyncable, Nullable } from "@/types";

export interface CacheEntry<T> {
	value: T;
	expiresAt: number;
}

export interface CacheParser {
	/**
	 * Serializes a value to a string for storage in the cache.
	 */
	stringify(value: unknown): string;

	/**
	 * Parses a string from the cache back into a value.
	 */
	parse<T = unknown>(raw: string): T;
}

export interface CacheAdapter {
	/**
	 * Gets a value from the cache.
	 */
	get<T = unknown>(key: string): Asyncable<Nullable<T>>;

	/**
	 * Sets a value in the cache.
	 */
	set<T = unknown>(key: string, value: T): Asyncable<void>;

	/**
	 * Removes a value from the cache.
	 */
	remove(key: string): Asyncable<void>;

	/**
	 * Clears the entire cache.
	 */
	clear(): Asyncable<void>;
}

export interface CacheConfig {
	/**
	 * The time-to-live (TTL) for cached entries in milliseconds. After this duration, the cached entry is considered expired and will be refreshed on the next request.
	 * Default: 5 minutes (300,000 ms)
	 * Use Infinity to never expire.
	 */
	ttlMs: number;
}

export interface AdapterConfig {
	/**
	 * The cache parser to use for serializing and deserializing cache entries. This allows for custom serialization strategies, such as JSON or other formats.
	 */
	parser: CacheParser;

	/**
	 * The prefix to use for cache keys. This can be useful to avoid key collisions in shared storage (like localStorage or sessionStorage).
	 */
	keyPrefix: string;
}

export interface CacheAdapterFeature {
	readonly kind: "adapter";
	readonly providers: Provider[];
}

export const CACHE_ADAPTER = new InjectionToken<CacheAdapter>("CACHE_ADAPTER");
export const CACHE_CONFIG = new InjectionToken<CacheConfig>("CACHE_CONFIG");
