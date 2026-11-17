export type Section = {
	sec_uuid: string;
	sec_name: string;
	sec_created_at: string;
	sec_updated_at: string;
};

export type ApiEnvelope<T> = {
	success: boolean;
	message: string;
	data: T;
};

export type SectionPayload = {
	sec_name: string;
};
