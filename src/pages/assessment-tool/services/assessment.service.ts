import { Injectable, WritableSignal, effect, inject, signal } from "@angular/core";

import { ScoringService } from "@/pages/assessment-tool/services/scoring.service";
import { AnswerOption, AssessmentData, IQuestionGroup } from "@/pages/assessment-tool/store";

import type { RevealDirection } from "@/animations/animations";

@Injectable({
	providedIn: "root",
})
export class AssessmentService {
	public readonly questionAnswers: WritableSignal<Record<string, AnswerOption>> = signal<Record<string, AnswerOption>>({});

	private readonly scoringService = inject(ScoringService);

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

	public calculateSectionScore(questionGroups: IQuestionGroup[], questionAnswers: Record<string, AnswerOption>): Record<string, number> {
		return questionGroups.reduce((scores: Record<string, number>, group) => {
			const groupAnswers = group.questionGroupQuestions.map((question) => questionAnswers[question.questionId]).filter((answer): answer is number => answer !== undefined);

			if (groupAnswers.length !== group.questionGroupQuestions.length || groupAnswers.length === 0) return scores;

			scores[group.questionGroupId] = this.scoringService.calculateSectionScore(groupAnswers);

			return scores;
		}, {});
	}

	public getRandomQuestionRevealDirection(): RevealDirection {
		const directions: RevealDirection[] = ["left", "right", "top", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"];
		const randomDirectionIndex = Math.floor(Math.random() * directions.length);
		const randomRevealDirection = directions.at(randomDirectionIndex);
		return randomRevealDirection ?? "bottom-right";
	}

	private syncQuestionAnswersWithLocalStorage(): void {
		const savedAnswers = localStorage.getItem("digiBAssessmentAnswers");
		if (savedAnswers) this.questionAnswers.set(JSON.parse(savedAnswers));

		effect(() => {
			const questionAnswers = this.questionAnswers();
			localStorage.setItem("digiBAssessmentAnswers", JSON.stringify(questionAnswers));
		});
	}
}
