import type { CachedFeatureModel } from "@/api/interfaces";
import type { Nullable } from "@/types";

export interface Language {
	code: string;
	name: string;
}

export interface LanguageResponse {
	languages: Language[];
}

export interface LanguageStateModel extends CachedFeatureModel<LanguageResponse> {
	selectedLanguage: Nullable<string>;
}
