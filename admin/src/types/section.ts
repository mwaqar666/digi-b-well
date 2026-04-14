export type Section = {
    sec_id?: number;
    sec_uuid: string;
    sec_name: string;
    sec_created_at?: string | null;
    sec_updated_at?: string | null;
    sec_deleted_at?: string | null;
};

export type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

export type SectionPayload = {
    sec_name: string;
};
