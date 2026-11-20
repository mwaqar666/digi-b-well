import { HttpContextToken, HttpErrorResponse } from "@angular/common/http";
import { retry, timer } from "rxjs";

import { ApiError } from "@/api/errors";

import type { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import type { Observable } from "rxjs";

import type { RetryPolicy } from "@/api/models";

// Default: retry safe GET requests twice with exponential backoff (1s, 2s)
export const retryPolicy: HttpContextToken<RetryPolicy> = new HttpContextToken<RetryPolicy>(() => ({
	count: 3,
	baseDelayMs: 1000,
}));

const retryableStatuses = new Set([0, 408, 429, 502, 503, 504]);

export const retryInterceptor: HttpInterceptorFn = (request: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
	const policy = request.context.get(retryPolicy);

	// Skip if disabled or if the HTTP method is not safe to retry (e.g., POST/PATCH/DELETE)
	const isSafeMethod = ["GET", "HEAD", "OPTIONS"].includes(request.method.toUpperCase());
	if (!isSafeMethod) return next(request);

	return next(request).pipe(
		retry({
			count: policy.count,
			delay: (error: unknown, retryCount: number) => {
				// Never retry application-level { data: null, error: ... } responses
				if (error instanceof ApiError) {
					throw error;
				}

				// Only retry transient network or gateway errors
				if (error instanceof HttpErrorResponse && retryableStatuses.has(error.status)) {
					// Exponential backoff with small jitter: ~1s, ~2s, ~4s...
					const jitter = Math.random() * 250;
					const backoffMs = policy.baseDelayMs * Math.pow(2, retryCount - 1) + jitter;
					return timer(backoffMs);
				}

				throw error;
			},
		}),
	);
};
