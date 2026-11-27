export interface SectionTranslation {
	section_id: number;
	language_code: string;
	title: string;
	description: string;
}

export interface Section {
	section_id: number;
	code: string;
	translations: SectionTranslation[];
}

export interface SectionResponse {
	sections: Section[];
	questionsCount: number;
}

export interface SectionWithOneTranslation extends Omit<Section, "translations"> {
	translation: SectionTranslation;
}
