export interface AnswerOptionTranslation {
	language_code: string;
	body: string;
}

export interface AnswerOption {
	value: number;
}

export interface AnswerOptionResponse {
	answerOptions: AnswerOption[];
}
