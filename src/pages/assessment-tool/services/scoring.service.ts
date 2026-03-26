import { AnswerOption } from "@/pages/assessment-tool/store";
import { Injectable, signal, WritableSignal } from "@angular/core";

@Injectable({
	providedIn: "root",
})
export class ScoringService {
	public readonly scores: WritableSignal<Record<string, number>> = signal({});

	private readonly minQuestionScore: number = AnswerOption.NotTrueAtAll;
	private readonly maxQuestionScore: number = AnswerOption.CompletelyTrue;
	private readonly minTargetScale: number = 1;
	private readonly maxTargetScale: number = 9;

	public calculateSectionScore(questionScores: number[]): number {
		const numberOfQuestions: number = questionScores.length;
		const minTotalScore: number = numberOfQuestions;

		const scaleRatio: ScaleRatio = new ScaleRatio(numberOfQuestions, this.maxQuestionScore, this.minTargetScale, this.maxTargetScale);
		const totalScore: TotalScore = new TotalScore(this.minQuestionScore, this.maxQuestionScore);
		questionScores.forEach((score: number) => totalScore.add(score));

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
	private totalScore: number = 0;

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
