import { Injectable, effect, signal } from "@angular/core";

import { AnswerOption, AssessmentData, IQuestionGroup } from "@/pages/assessment-tool/store";

import type { Signal, WritableSignal } from "@angular/core";

@Injectable({
	providedIn: "root",
})
export class AssessmentService {
	private readonly _questionAnswers: WritableSignal<Record<string, AnswerOption>> = signal<Record<string, AnswerOption>>({});

	public constructor() {
		this.syncQuestionAnswersWithLocalStorage();
	}

	public checkIfIsFirstQuestion(sectionId: string, questionGroupIndex: number, questionIndex: number): boolean {
		const isFirstSection = AssessmentData.findIndex((section) => section.sectionId === sectionId) === 0;
		return isFirstSection && questionGroupIndex === 0 && questionIndex === 0;
	}

	public checkIfIsLastQuestion(sectionId: string, questionGroupIndex: number, questionIndex: number, questionGroups: IQuestionGroup[]): boolean {
		const isLastSection = AssessmentData.findIndex((section) => section.sectionId === sectionId) === AssessmentData.length - 1;
		const isLastGroup = questionGroupIndex === questionGroups.length - 1;
		const currentGroup = questionGroups.at(questionGroupIndex);
		const isLastInQuestionGroup = currentGroup ? questionIndex === currentGroup.questionGroupQuestions.length - 1 : false;
		return isLastSection && isLastGroup && isLastInQuestionGroup;
	}

	public calculateSectionProgress(groups: IQuestionGroup[], currentGroupIndex: number, currentQuestionIndex: number): number {
		const { totalQuestions, completedQuestions } = groups.reduce(
			(acc, group, index) => {
				const groupLength = group.questionGroupQuestions.length;
				acc.totalQuestions += groupLength;

				if (index < currentGroupIndex) {
					acc.completedQuestions += groupLength;
				} else if (index === currentGroupIndex) {
					acc.completedQuestions += currentQuestionIndex + 1;
				}

				return acc;
			},
			{ totalQuestions: 0, completedQuestions: 0 },
		);

		return totalQuestions === 0 ? 0 : (completedQuestions / totalQuestions) * 100;
	}

	public getQuestionAnswers(): Signal<Record<string, AnswerOption>> {
		return this._questionAnswers.asReadonly();
	}

	public setQuestionAnswer(questionId: string, answer: AnswerOption): void {
		this._questionAnswers.update((answers) => ({
			...answers,
			[questionId]: answer,
		}));
	}

	public resetQuestionAnswers(): void {
		this._questionAnswers.set({});
	}

	private syncQuestionAnswersWithLocalStorage(): void {
		const savedAnswers = localStorage.getItem("digiBAssessmentAnswers");
		if (savedAnswers) this._questionAnswers.set(JSON.parse(savedAnswers));

		effect(() => {
			const questionAnswers = this._questionAnswers();
			localStorage.setItem("digiBAssessmentAnswers", JSON.stringify(questionAnswers));
		});
	}
}
