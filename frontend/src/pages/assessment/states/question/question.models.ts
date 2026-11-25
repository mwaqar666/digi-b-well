export interface QuestionTranslation {
	question_id: number;
	language_code: string;
	body: string;
}

export interface Question {
	question_id: number;
	qg_id: number;
	translations: QuestionTranslation[];
}

export interface QuestionGroupTranslation {
	qg_id: number;
	language_code: string;
	title: string;
	description: string;
}

export interface QuestionGroup {
	qg_id: number;
	code: string;
	translations: QuestionGroupTranslation[];
	questions: Question[];
}

export interface QuestionResponse {
	questionGroups: QuestionGroup[];
}
