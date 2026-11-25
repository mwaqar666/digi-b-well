import { environment } from "@/environment";

import type { HttpInterceptorFn } from "@angular/common/http";

export const baseUrlInterceptor: HttpInterceptorFn = (request, next) => {
	// Skip requests that already specify an absolute URL (e.g., third-party APIs or local assets)
	if (/^https?:\/\//i.test(request.url) || request.url.startsWith("/assets")) {
		return next(request);
	}

	const url = `${environment.api.baseUrl.replace(/\/+$/, "")}/${request.url.replace(/^\/+/, "")}`;

	return next(request.clone({ url }));
};
