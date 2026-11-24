import type { Asyncable, Nullable } from "@/types";
import type { AdapterConfig, CacheAdapter } from "../cache.models";

export abstract class AbstractCacheAdapter<TConfig extends AdapterConfig> implements CacheAdapter {
	protected constructor(protected readonly config: TConfig) {
		//
	}

	public abstract get<T = unknown>(key: string): Asyncable<Nullable<T>>;

	public abstract set<T = unknown>(key: string, value: T): Asyncable<void>;

	public abstract remove(key: string): Asyncable<void>;

	public abstract clear(): Asyncable<void>;

	protected formatKey(key: string): string {
		return `${this.config.keyPrefix}:${key}`;
	}
}
