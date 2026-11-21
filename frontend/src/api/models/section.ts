export interface SectionTranslation {
	language_code: string;
	title: string;
	description: string;
}

export interface Section {
	code: string;
	translations: SectionTranslation[];
}

export interface SectionResponse {
	sections: Section[];
}
