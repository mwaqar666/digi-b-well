export interface AnswerOptionTranslation {
	ao_id: number;
	language_code: string;
	body: string;
}

export interface AnswerOption {
	ao_id: number;
	value: number;
	translations: AnswerOptionTranslation[];
}

export interface AnswerOptionResponse {
	answerOptions: AnswerOption[];
}

export interface AnswerOptionWithOneTranslation extends Omit<AnswerOption, "translations"> {
	translation: AnswerOptionTranslation;
}
