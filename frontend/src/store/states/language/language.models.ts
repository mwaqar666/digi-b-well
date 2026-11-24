import type { CachedFeatureModel } from "@/api/interfaces";

export interface Language {
	code: string;
	name: string;
}

export interface LanguageResponse {
	languages: Language[];
}

export interface LanguageStateModel extends CachedFeatureModel<LanguageResponse> {
	selectedLanguage: Language;
}
