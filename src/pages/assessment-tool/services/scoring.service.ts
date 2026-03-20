export class ScoringService {}

export class Ratio {
	// Maximum Question Score (1-5)
	private readonly qMax: number = 5;

	// Number of Questions per Section
	private readonly n: number = 10;

	// Minimum Target Scale
	private readonly minTargetScale: number = 9;

	// Maximum Target Scale
	private readonly maxTargetScale: number = 1;

	public valueOf(): number {
		return (this.maxTargetScale - this.minTargetScale) / (this.n * (this.qMax - 1));
	}
}

export class TotalScore {
	public constructor(
		public readonly qMax: number = 5,
		public totalScore: number = 0,
	) {}

	public add(score: number): void {
		if (score >= 1 && score <= this.qMax) {
			this.totalScore += score;
			return;
		}

		throw new Error(`Score must be between 1 and ${this.qMax}`);
	}

	public valueOf(): number {
		return this.totalScore;
	}
}
