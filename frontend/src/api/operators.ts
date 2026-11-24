import { effect, inject, untracked } from "@angular/core";
import { createSelectMap, createSelector, dispatch, StateToken } from "@ngxs/store";
import { catchError, defer, of, switchMap, tap } from "rxjs";

import { CacheService } from "@/cache/service";

import type { ActionDef, StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Delegate } from "@/types";
import type { CachedFeature, CachedFeatureModel, CachedFeatureOptions, CachedFetcher, CachedSelectors, CachedStateMap, FetchCall, StateDeps } from "./interfaces";

export const createApiFeatureWithCache = <T, S extends CachedFeatureModel<T> = CachedFeatureModel<T>, TArgs extends unknown[] = [], Action extends ActionDef<TArgs> = ActionDef<TArgs>>(
	options: CachedFeatureOptions<T, TArgs, Action>,
): CachedFeature<T, S, TArgs> => {
	const createCacheKey = (args: TArgs) => [options.name, ...args].join(":");

	const token: StateToken<S> = new StateToken<S>(options.name as never);

	const defaults: S = {
		data: options.initialData,
		loading: false,
		loaded: false,
		activeCacheKey: null,
		error: null,
	} as S;

	// 1. Pure memoized NGXS property selectors (for resolvers & derived @Selectors)
	const selectors: CachedSelectors<T, S> = {
		data: createSelector([token], (state: S) => state.data),
		loading: createSelector([token], (state: S) => state.loading),
		loaded: createSelector([token], (state: S) => state.loaded),
		activeCacheKey: createSelector([token], (state: S) => state.activeCacheKey),
		error: createSelector([token], (state: S) => state.error),
	};

	// 2. Reactive signal hook for components (auto-fetches on mount or key change)
	const state: Delegate<CachedStateMap<T, S>, StateDeps<TArgs>> = (...argsOrFactory: StateDeps<TArgs>): CachedStateMap<T, S> => {
		const stateMap: CachedStateMap<T, S> = createSelectMap(selectors);
		const triggerFetch = dispatch(options.fetchAction);

		const isReactiveFactory = argsOrFactory.length === 1 && typeof argsOrFactory[0] === "function";

		if (isReactiveFactory) {
			const argsFactory = argsOrFactory[0] as Delegate<TArgs, []>;

			// Runs initially AND re-runs automatically whenever any Signal read inside getArgs() changes
			effect(() => {
				const args = argsFactory();
				const targetKey = createCacheKey(args);

				untracked(() => {
					const isAlreadyLoadedForKey = stateMap.loaded() && stateMap.activeCacheKey() === targetKey;

					if (!isAlreadyLoadedForKey && !stateMap.loading()) triggerFetch(...args);
				});
			});
		} else {
			const args = argsOrFactory as TArgs;
			const targetKey = createCacheKey(args);

			untracked(() => {
				const isAlreadyLoadedForKey = stateMap.loaded() && stateMap.activeCacheKey() === targetKey;

				if (!isAlreadyLoadedForKey && !stateMap.loading()) triggerFetch(...args);
			});
		}

		return stateMap;
	};

	// 3. State-class fetcher factory (only needs the API call inside @Action)
	const fetcher: CachedFeature<T, S, TArgs>["fetcher"] = (): CachedFetcher<T, S, TArgs> => {
		const cache = inject(CacheService);

		const fetch = (context: StateContext<S>, request$: Observable<T>, ...fetchCall: FetchCall<TArgs>): Observable<void> => {
			const [providedArgs, execOptions = {}] = fetchCall;

			// The public FetchCall type enforces the arguments;
			// this cast only supplies the runtime default.
			const args = (providedArgs ?? []) as TArgs;

			return defer(() => {
				const state = context.getState();
				const targetKey = createCacheKey(args);
				const forceRefresh = execOptions.forceRefresh ?? false;
				const ttlMs = execOptions.ttlMs ?? options.ttlMs;

				// Skip if the exact same key is currently in flight
				if (state.loading && state.activeCacheKey === targetKey) return of(void 0);

				// Layer 1: In-memory NGXS store hit for this exact parameter key
				if (state.loaded && state.activeCacheKey === targetKey && !forceRefresh) return of(void 0);

				context.setState((state) => ({
					...state,
					loading: true,
					activeCacheKey: targetKey,
					error: null,
				}));

				// Layer 2: Persistent CacheService check for targetKey
				const cacheLookup$ = !forceRefresh ? cache.get<T>(targetKey) : of(null);

				return cacheLookup$.pipe(
					switchMap((cachedValue) => {
						if (cachedValue !== null) {
							context.setState((state) => ({
								...state,
								data: cachedValue,
								loading: false,
								loaded: true,
								activeCacheKey: targetKey,
							}));

							return of(void 0);
						}

						// Layer 3: Server API call -> writes to CacheService & NGXS store
						return request$.pipe(
							switchMap((serverData) => {
								return cache.set(targetKey, serverData, ttlMs).pipe(
									tap(() => {
										context.setState((state) => ({
											...state,
											data: serverData,
											loading: false,
											loaded: true,
											activeCacheKey: targetKey,
										}));
									}),
									switchMap(() => of(void 0)),
								);
							}),
						);
					}),
					catchError((err: Error) => {
						context.setState((state) => ({
							...state,
							loading: false,
							error: err.message || "Failed to load data",
						}));

						return of(void 0);
					}),
				);
			});
		};

		return fetch;
	};

	return {
		token,
		defaults,
		selectors,
		state,
		fetcher,
	};
};
