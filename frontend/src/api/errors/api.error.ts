import type { ApiErrorPayload } from "@/api/models";

export class ApiError<E extends ApiErrorPayload = ApiErrorPayload> extends Error {
	public constructor(
		public readonly payload: E,
		public readonly status: number,
	) {
		super(payload.message);
	}
}

export class ApiValidationError extends ApiError<ApiErrorPayload> {
	public constructor(
		public override readonly payload: ApiErrorPayload,
		public override readonly status: number,
		public readonly errors: Record<string, string[]>,
	) {
		super(payload, status);
	}
}
