import { HttpResponse } from "@angular/common/http";
import { map } from "rxjs";

import { ApiError, ApiValidationError } from "@/api/errors";

import type { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import type { Observable } from "rxjs";

import type { ApiErrorPayload, ApiResponse, ApiValidationErrorPayload } from "@/api/models";

const isApiEnvelope = (body: unknown): body is ApiResponse<unknown> => {
	return typeof body === "object" && body !== null && "data" in body && "error" in body;
};

const isValidationError = (error: ApiErrorPayload): error is ApiValidationErrorPayload => {
	return "details" in error && error.details === "object" && error.details !== null;
};

export const apiFormatInterceptor: HttpInterceptorFn = (request: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
	const response = next(request);

	return response.pipe(
		map((event) => {
			if (!(event instanceof HttpResponse) || !isApiEnvelope(event.body)) {
				return event;
			}

			if (event.body.error !== null) {
				const apiError = isValidationError(event.body.error) ? new ApiValidationError(event.body.error, event.status, event.body.error.details) : new ApiError(event.body.error, event.status);

				throw apiError;
			}

			return event.clone({ body: event.body.data });
		}),
	);
};
