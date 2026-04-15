import type { AssessmentLanguage, ParticipantType, QuestionType } from "@/pages/assessment-tool/store/assessment.enum";

export type TQuestionGroupId = `${string}-${QuestionType}`;
export type TQuestionId = `${TQuestionGroupId}-Q${number}`;
export type TParticipantType = `${ParticipantType}`;
export type TLanguageCode = `${AssessmentLanguage}`;

export type TLocalizedText = Record<TLanguageCode, string>;

export interface IQuestion {
	questionId: TQuestionId;
	questionTitle: string;
}

export interface ILocalizedQuestion {
	questionId: TQuestionId;
	questionTitle: TLocalizedText;
}

export interface IQuestionGroup {
	questionGroupId: TQuestionGroupId;
	questionGroupTitle: string;
	questionGroupType: QuestionType;
	questionGroupQuestions: IQuestion[];
}

export interface ILocalizedQuestionGroup {
	questionGroupId: TQuestionGroupId;
	questionGroupTitle: TLocalizedText;
	questionGroupType: QuestionType;
	questionGroupQuestions: ILocalizedQuestion[];
}

export interface ISection {
	sectionId: string;
	sectionTitle: string;
	sectionQuestionGroups: IQuestionGroup[];
}

export interface ILocalizedSection {
	sectionId: string;
	sectionTitle: TLocalizedText;
	sectionQuestionGroups: ILocalizedQuestionGroup[];
}

export interface IAssessmentSelection {
	participantType: TParticipantType;
	language: TLanguageCode;
	participantName: string;
}

export interface IResult {
	questionGroups: {
		questionGroupId: TQuestionGroupId;
		questionGroupType: QuestionType;
		questionGroupQuestions: IQuestion[];
	};
}
