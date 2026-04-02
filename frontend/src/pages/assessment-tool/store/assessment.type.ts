import type { QuestionType } from "@/pages/assessment-tool/store/assessment.enum";

export type TQuestionGroupId = `${string}-${QuestionType}`;
export type TQuestionId = `${TQuestionGroupId}-Q${number}`;

export interface IQuestion {
	questionId: TQuestionId;
	questionTitle: string;
}

export interface IQuestionGroup {
	questionGroupId: TQuestionGroupId;
	questionGroupTitle: string;
	questionGroupType: QuestionType;
	questionGroupQuestions: IQuestion[];
}

export interface ISection {
	sectionId: string;
	sectionTitle: string;
	sectionQuestionGroups: IQuestionGroup[];
}

export interface IResult {
	questionGroups: {
		questionGroupId: TQuestionGroupId;
		questionGroupType: QuestionType;
		questionGroupQuestions: IQuestion[];
	};
	
}
