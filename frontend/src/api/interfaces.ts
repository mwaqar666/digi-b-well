import type { ActionDef, createSelectMap, StateContext, StateToken } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Delegate, Key, Nullable } from "@/types";

export interface ApiErrorPayload {
	type: string;
	message: string;
}

export interface ApiValidationErrorPayload extends ApiErrorPayload {
	details: Record<string, string[]>;
}

export interface ApiSuccessfulResponse<T> {
	data: T;
	error: null;
}

export interface ApiErrorResponse<T extends ApiErrorPayload> {
	data: null;
	error: T;
}

export type ApiResponse<T, E extends ApiErrorPayload = ApiErrorPayload> = ApiSuccessfulResponse<T> | ApiErrorResponse<E>;

export interface CachedFeatureModel<T> {
	data: T;
	loading: boolean;
	loaded: boolean;
	activeCacheKey: Nullable<string>;
	error: Nullable<string>;
}

export interface CacheOptions {
	ttlMs: number;
}

export interface CachedFeatureOptions<T, TArgs extends unknown[], Action extends ActionDef<TArgs> = ActionDef<TArgs>> extends Partial<CacheOptions> {
	name: string;
	initialData: T;
	fetchAction: Action;
}

export interface CachedFeature<T, S extends CachedFeatureModel<T> = CachedFeatureModel<T>, TArgs extends unknown[] = []> {
	token: StateToken<S>;
	defaults: S;
	selectors: CachedSelectors<T, S>;
	state: Delegate<CachedStateMap<T, S>, StateDeps<TArgs>>;
	fetcher: Delegate<CachedFetcher<T, S, TArgs>>;
}

export type CachedSelectors<T, S extends CachedFeatureModel<T> = CachedFeatureModel<T>> = {
	[K in Key<CachedFeatureModel<T>>]: Delegate<S[K], [S]>;
};

export type FetchCall<TArgs extends unknown[] = unknown[]> = TArgs extends [] ? [args?: TArgs, execOptions?: Partial<CachedFetchOptions>] : [args: TArgs, execOptions?: Partial<CachedFetchOptions>];

export type CachedFetcher<T, S extends CachedFeatureModel<T> = CachedFeatureModel<T>, TArgs extends unknown[] = []> = Delegate<Observable<void>, [StateContext<S>, Observable<T>, ...FetchCall<TArgs>]>;

export type StateDeps<TArgs extends unknown[] = unknown[]> = TArgs | [Delegate<TArgs, []>];

export type CachedStateMap<T, S extends CachedFeatureModel<T>> = ReturnType<typeof createSelectMap<CachedSelectors<T, S>>>;

export interface CachedFetchOptions extends CacheOptions {
	forceRefresh: boolean;
}

export interface RetryPolicy {
	count: number;
	baseDelayMs: number;
}
