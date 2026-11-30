import type { Nullable } from "@/types";

export interface Assessment {
	participantType: string;
	answers: SectionAnswerMap;
	response: Nullable<AssessmentResponse>;
}

export type SectionAnswerMap = Record<string, QuestionGroupAnswerMap>; // sectionCode => IQuestionGroupAnswerMap

export type QuestionGroupAnswerMap = Record<string, QuestionAnswerMap>; // questionGroupCode => IQuestionAnswerMap

export type QuestionAnswerMap = Record<number, number>; // questionId => answerOptionId

export interface ScaledScoreClass {
	scaled: number;
	class: string;
}

export interface Scores {
	demand: ScaledScoreClass;
	resource: ScaledScoreClass;
}

export interface Stress {
	code: string;
	name: string;
}

export interface StressScore {
	scores: Scores;
	stress: Stress;
}

export interface StressContentTranslation {
	body: string;
	language_code: string;
}

export interface SectionStressContent extends StressScore {
	content: StressContentTranslation[];
}

export type SectionStressScore = Record<string, SectionStressContent>; // sectionCode => IStressScore

export interface AssessmentDescription {
	name: string;
	title: string;
	description: string;
}

export interface AssessmentResponse {
	description: AssessmentDescription;
	sections: SectionStressScore;
	total: StressScore;
}
