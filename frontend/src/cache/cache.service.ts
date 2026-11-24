import { inject, Service } from "@angular/core";
import { catchError, defer, from, isObservable, map, of, switchMap } from "rxjs";

import { CACHE_ADAPTER, CACHE_CONFIG } from "./cache.models";

import type { Observable } from "rxjs";

import type { Asyncable, Nullable } from "@/types";
import type { CacheAdapter, CacheConfig, CacheEntry } from "./cache.models";

function normalizeToObservable<T>(value: Asyncable<T>): Observable<T> {
	if (isObservable(value)) return value;
	if (value instanceof Promise) return from(value);
	return of(value);
}

@Service({ autoProvided: false })
export class CacheService {
	private readonly config: CacheConfig = inject(CACHE_CONFIG);
	private readonly adapter: CacheAdapter = inject(CACHE_ADAPTER);

	public get<T>(key: string): Observable<Nullable<T>> {
		return defer(() => {
			const result = this.adapter.get<CacheEntry<T>>(key);

			return normalizeToObservable(result).pipe(
				switchMap((entry) => {
					if (!entry) return of(null);

					if (Date.now() <= entry.expiresAt) return of(entry.value);

					const result = this.adapter.remove(key);
					return normalizeToObservable(result).pipe(map(() => null));
				}),
				catchError(() => of(null)),
			);
		});
	}

	public set<T>(key: string, value: T, overrideTtlMs?: number): Observable<void> {
		return defer(() => {
			const ttl = overrideTtlMs ?? this.config.ttlMs;

			const entry: CacheEntry<T> = { value, expiresAt: ttl + Date.now() };
			const result = this.adapter.set(key, entry);

			return normalizeToObservable(result);
		});
	}

	public remove(key: string): Observable<void> {
		return defer(() => {
			const result = this.adapter.remove(key);

			return normalizeToObservable(result);
		});
	}

	public clear(): Observable<void> {
		return defer(() => {
			const result = this.adapter.clear();

			return normalizeToObservable(result);
		});
	}
}
