import type { QuestionType } from "@/pages/assessment-tool/store/assessment.enum";

export type TQuestionId<TQuestionType extends QuestionType> = `S${number}-${TQuestionType}-Q${number}`;

export interface IQuestion<TQuestionType extends QuestionType> {
	questionId: TQuestionId<TQuestionType>;
	questionTitle: string;
	questionType: TQuestionType;
}

export type TQuestionGroup = {
	[QT in QuestionType]: IQuestion<QT>[];
};

export interface ISection {
	sectionId: string;
	sectionTitle: string;
	sectionQuestionGroups: TQuestionGroup;
}
