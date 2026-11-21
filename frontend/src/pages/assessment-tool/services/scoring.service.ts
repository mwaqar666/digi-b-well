import { effect, inject, Injectable, signal } from "@angular/core";

import { AssessmentService } from "@/pages/assessment-tool/services/assessment.service";
import { AnswerOption } from "@/pages/assessment-tool/store";

import type { Signal, WritableSignal } from "@angular/core";

import type { IQuestion, IQuestionGroup } from "@/pages/assessment-tool/store";
import type { Optional } from "@/types";

@Injectable({
	providedIn: "root",
})
export class ScoringService {
	private readonly _scores: WritableSignal<Record<string, number>> = signal({});
	private readonly assessmentService: AssessmentService = inject(AssessmentService);

	private readonly minQuestionScore: number = AnswerOption.NotTrueAtAll;
	private readonly maxQuestionScore: number = AnswerOption.CompletelyTrue;
	private readonly minTargetScale: number = 1;
	private readonly maxTargetScale: number = 9;

	public constructor() {
		this.syncScoresWithLocalStorage();

		this.recalculateScoreOnAnswerChange();
	}

	public getScores(): Signal<Record<string, number>> {
		return this._scores.asReadonly();
	}

	public resetScores(): void {
		this._scores.set({});
	}

	private syncScoresWithLocalStorage(): void {
		const savedScores = localStorage.getItem("digiBAssessmentScores");
		if (savedScores) this._scores.set(JSON.parse(savedScores));

		effect(() => {
			const scores = this._scores();
			localStorage.setItem("digiBAssessmentScores", JSON.stringify(scores));
		});
	}

	private recalculateScoreOnAnswerChange(): void {
		const questionAnswerSignal = this.assessmentService.getQuestionAnswers();

		effect(() => {
			const questionAnswers = questionAnswerSignal();
			const allGroups = this.assessmentService.getCurrentSections().flatMap((section) => section.sectionQuestionGroups);
			this.calculateGroupScores(allGroups, questionAnswers);
		});
	}

	private calculateGroupScores(questionGroups: IQuestionGroup[], questionAnswers: Record<string, AnswerOption>): void {
		const finalScores = questionGroups.reduce((scores: Record<string, number>, group: IQuestionGroup) => {
			const groupAnswers = group.questionGroupQuestions
				.map((question: IQuestion) => questionAnswers[question.questionId])
				.filter((answer: Optional<AnswerOption>): answer is AnswerOption => !!answer);

			if (groupAnswers.length !== group.questionGroupQuestions.length || groupAnswers.length === 0) return scores;

			scores[group.questionGroupId] = this.calculateScalarScore(groupAnswers);

			return scores;
		}, {});

		this._scores.set(finalScores);
	}

	private calculateScalarScore(questionScores: AnswerOption[]): number {
		const numberOfQuestions: number = questionScores.length;
		const minTotalScore: number = numberOfQuestions;

		const scaleRatio: ScaleRatio = new ScaleRatio(numberOfQuestions, this.maxQuestionScore, this.minTargetScale, this.maxTargetScale);
		const totalScore: TotalScore = new TotalScore(this.minQuestionScore, this.maxQuestionScore);
		questionScores.forEach((score: AnswerOption) => totalScore.add(score));

		return (+totalScore - minTotalScore) * +scaleRatio + this.minTargetScale;
	}
}

class ScaleRatio {
	public constructor(
		private readonly numberOfQuestions: number,
		private readonly maxQuestionScore: number,
		private readonly minTargetScale: number,
		private readonly maxTargetScale: number,
	) {}

	public [Symbol.toPrimitive](hint: "number" | "string" | "default"): number | string {
		const ratio = (this.maxTargetScale - this.minTargetScale) / (this.numberOfQuestions * (this.maxQuestionScore - 1));

		return ["default", "number"].includes(hint) ? ratio : ratio.toString();
	}
}

class TotalScore {
	private totalScore = 0;

	public constructor(
		private readonly minQuestionScore: number,
		private readonly maxQuestionScore: number,
	) {}

	public add(score: number): this {
		if (score < this.minQuestionScore || score > this.maxQuestionScore) {
			throw new Error(`Score must be between ${this.minQuestionScore} and ${this.maxQuestionScore}`);
		}

		this.totalScore += score;

		return this;
	}

	public [Symbol.toPrimitive](hint: "number" | "string" | "default"): number | string {
		return ["default", "number"].includes(hint) ? this.totalScore : this.totalScore.toString();
	}
}
