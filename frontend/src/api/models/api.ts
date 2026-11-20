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

export interface RetryPolicy {
	count: number;
	baseDelayMs: number;
}
