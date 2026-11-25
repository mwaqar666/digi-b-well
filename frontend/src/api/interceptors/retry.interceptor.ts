import { HttpErrorResponse } from "@angular/common/http";
import { retry, timer } from "rxjs";

import { environment } from "@/environment";
import { ApiError } from "../errors";

import type { HttpInterceptorFn } from "@angular/common/http";

const safeMethods = ["GET", "HEAD", "OPTIONS"];
const retryableStatuses = new Set([0, 408, 429, 502, 503, 504]);

export const retryInterceptor: HttpInterceptorFn = (request, next) => {
	// Skip if disabled or if the HTTP method is not safe to retry (e.g., POST/PATCH/DELETE)
	const isSafeMethod = safeMethods.includes(request.method.toUpperCase());
	if (!isSafeMethod) return next(request);

	return next(request).pipe(
		retry({
			count: environment.api.retryPolicy.maxRetries,
			delay: (error: unknown, retryCount: number) => {
				// Never retry application-level { data: null, error: ... } responses
				if (error instanceof ApiError) throw error;

				// Only retry transient network or gateway errors
				if (!(error instanceof HttpErrorResponse) || !retryableStatuses.has(error.status)) throw error;

				return timer(
					// x2 Exponential backoff: ~1s, ~2s, ~4s...
					environment.api.retryPolicy.delayMs * Math.pow(2, retryCount - 1),
				);
			},
		}),
	);
};
