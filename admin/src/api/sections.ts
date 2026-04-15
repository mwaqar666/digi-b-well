import apiFetch from "@wordpress/api-fetch";
import type { ApiEnvelope, Section, SectionPayload } from "../types/section";

type SectionListResponse = {
	sections: Section[];
};

type SectionEntityResponse = {
	section: Section;
};

type DeleteResponse = {
	deleted: boolean;
};

const SECTION_BASE = "/digib/section";

const unwrapResponse = <T>(response: ApiEnvelope<T>): T => {
	if (!response.success) {
		throw new Error(response.message || "Request failed.");
	}

	return response.data;
};

export const listSections = async (): Promise<Section[]> => {
	const response = await apiFetch<ApiEnvelope<SectionListResponse>>({
		path: SECTION_BASE,
		method: "GET",
	});
	return unwrapResponse(response).sections;
};

export const getSection = async (secUuid: string): Promise<Section> => {
	const response = await apiFetch<ApiEnvelope<SectionEntityResponse>>({
		path: `${SECTION_BASE}/${secUuid}`,
		method: "GET",
	});
	return unwrapResponse(response).section;
};

export const createSection = async (payload: SectionPayload): Promise<Section> => {
	const response = await apiFetch<ApiEnvelope<SectionEntityResponse>>({
		path: SECTION_BASE,
		method: "POST",
		data: payload,
	});
	return unwrapResponse(response).section;
};

export const updateSection = async (secUuid: string, payload: SectionPayload): Promise<Section> => {
	const response = await apiFetch<ApiEnvelope<SectionEntityResponse>>({
		path: `${SECTION_BASE}/${secUuid}`,
		method: "PUT",
		data: payload,
	});
	return unwrapResponse(response).section;
};

export const deleteSection = async (secUuid: string): Promise<boolean> => {
	const response = await apiFetch<ApiEnvelope<DeleteResponse>>({
		path: `${SECTION_BASE}/${secUuid}`,
		method: "DELETE",
	});
	return unwrapResponse(response).deleted;
};
