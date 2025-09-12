export enum QuestionType {
	SingleChoice = 0,
	MultiChoice = 1,
}

export interface IChoice {
	choiceId: string;
	choiceText: string;
}

export interface ISubQuestion {
	subQuestionId: string;
	subQuestionTitle: string;
	subQuestionType: QuestionType;
	subQuestionChoices: IChoice[];
}

export interface IQuestion {
	questionId: string;
	questionTitle: string;
	questionSubQuestions: ISubQuestion[];
}

export interface ISection {
	sectionId: string;
	sectionTitle: string;
	sectionQuestions: IQuestion[];
}
