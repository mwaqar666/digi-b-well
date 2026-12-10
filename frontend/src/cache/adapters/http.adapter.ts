import { HttpHeaders, HttpParams } from "@angular/common/http";
import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { catchError, map, of } from "rxjs";

import { environment } from "@/environment";
import { AbstractAdapter } from "./abstract.adapter";

import type { Observable } from "rxjs";

import type { Nullable } from "@/types";
import type { AdapterConfig, CacheAdapter } from "../interfaces";

export type HttpMethods = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface HttpAdapterActionConfig {
	method: HttpMethods;
	url: string;
}

export type HttpAdapterActionsConfig = {
	[K in keyof CacheAdapter]: HttpAdapterActionConfig;
};

export interface HttpAdapterConfig extends AdapterConfig {
	endpointUrl: string;
	headers: Record<string, string>;
	actions: HttpAdapterActionsConfig;
}

@Service({ autoProvided: false })
export class HttpAdapter extends AbstractAdapter<HttpAdapterConfig> {
	protected override readonly config: HttpAdapterConfig = environment.cache.adapters.http;

	private readonly baseUrl: string = this.config.endpointUrl.replace(/\/+$/, "");
	private readonly headers: HttpHeaders = new HttpHeaders(this.config.headers);

	private readonly http: HttpClient = inject(HttpClient);

	public get<T = unknown>(key: string): Observable<Nullable<T>> {
		if (!this.isBrowser) return of(null);

		const storageKey = this.formatKey(key);
		const params = new HttpParams().set("key", storageKey);

		return this.handleHttp(this.config.actions.get.method, this.config.actions.get.url, params).pipe(
			map((raw) => (raw ? this.config.parser.parse<T>(raw) : null)),

			// Todo: Consider throwing proper errors.
			catchError(() => of(null)),
		);
	}

	public set<T = unknown>(key: string, value: T): Observable<void> {
		if (!this.isBrowser) return of(void 0);

		const storageKey = this.formatKey(key);
		const serialized = this.config.parser.stringify(value);
		const params = new HttpParams().set("key", storageKey).set("value", serialized);

		return this.handleHttp(this.config.actions.set.method, this.config.actions.set.url, params).pipe(
			map(() => void 0),

			// Todo: Consider throwing proper errors.
			catchError(() => of(void 0)),
		);
	}

	public remove(key: string): Observable<void> {
		if (!this.isBrowser) return of(void 0);

		const storageKey = this.formatKey(key);
		const params = new HttpParams().set("key", storageKey);

		return this.handleHttp(this.config.actions.remove.method, this.config.actions.remove.url, params).pipe(
			map(() => void 0),

			// Todo: Consider throwing proper errors.
			catchError(() => of(void 0)),
		);
	}

	public clear(): Observable<void> {
		if (!this.isBrowser) return of(void 0);

		return this.handleHttp(this.config.actions.clear.method, this.config.actions.clear.url).pipe(
			map(() => void 0),

			// Todo: Consider throwing proper errors.
			catchError(() => of(void 0)),
		);
	}

	private handleHttp(method: HttpMethods, url: string, params: HttpParams = new HttpParams()): Observable<string> {
		const actionUrl = [this.baseUrl, url.replace(/^\/+|\/+$/g, "")].join("/");

		return this.http.request(method, actionUrl, {
			params,
			headers: this.headers,
			responseType: "text",
		});
	}
}
