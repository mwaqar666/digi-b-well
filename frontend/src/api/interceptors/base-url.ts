import { inject, InjectionToken } from "@angular/core";

import type { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import type { Observable } from "rxjs";

export const ApiBaseUrlInjectionToken = new InjectionToken<string>("API_BASE_URL");

export const baseUrlInterceptor: HttpInterceptorFn = (request: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
	// Skip requests that already specify an absolute URL (e.g., third-party APIs or local assets)
	if (/^https?:\/\//i.test(request.url) || request.url.startsWith("/assets")) {
		return next(request);
	}

	const baseUrl = inject(ApiBaseUrlInjectionToken).replace(/\/+$/, "");
	const url = baseUrl.concat("/").concat(request.url.replace(/^\/+/, ""));

	return next(request.clone({ url }));
};
