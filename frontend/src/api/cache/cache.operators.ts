import { createPropertySelectors } from "@ngxs/store";
import { catchError, defer, of, tap } from "rxjs";

import type { StateContext, StateToken } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Nullable } from "@/types";
import type { CachedStateModel, CacheOptions } from "./cache.interface";

export const createCachedSelectors = <T>(token: StateToken<CachedStateModel<T>>) => createPropertySelectors(token);

export const createCachedDefaults = <T>(data: T): CachedStateModel<T> => ({
	data: data,
	loading: false,
	loaded: false,
	lastFetched: null,
	error: null,
});

export const fetchWithCache = <T>(context: StateContext<CachedStateModel<T>>, request$: Observable<T>, options: Partial<CacheOptions> = {}): Observable<Nullable<T>> => {
	return defer(() => {
		const state = context.getState();
		const { forceRefresh = false, ttlMs = 5 * 60 * 1000 } = options;

		// 1. Skip if a request is already in flight
		if (state.loading) return of(null);

		// 2. Skip if valid cached data already exists
		const isExpired = state.lastFetched !== null && Date.now() - state.lastFetched > ttlMs;

		if (state.loaded && !isExpired && !forceRefresh) return of(state.data);

		// 3. Otherwise fetch and update cache metadata automatically
		context.patchState({ loading: true, error: null });

		return request$.pipe(
			tap((data) => {
				context.patchState({
					data,
					loading: false,
					loaded: true,
					lastFetched: Date.now(),
				});
			}),
			catchError((err: Error) => {
				context.patchState({
					loading: false,
					error: err.message || "Request failed",
				});

				return of(null);
			}),
		);
	});
};
