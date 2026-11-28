export interface IAssessment {
	participantType: string;
	answers: SectionAnswerMap;
}

export type SectionAnswerMap = Record<string, QuestionGroupAnswerMap>; // sectionCode => IQuestionGroupAnswerMap

export type QuestionGroupAnswerMap = Record<string, QuestionAnswerMap>; // questionGroupCode => IQuestionAnswerMap

export type QuestionAnswerMap = Record<number, number>; // questionId => answerOptionId
