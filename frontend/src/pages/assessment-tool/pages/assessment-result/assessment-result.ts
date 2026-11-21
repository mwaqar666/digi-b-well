import { Component, computed, inject } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";

import { AssessmentService } from "@/pages/assessment-tool/services/assessment.service";
import { ScoringService } from "@/pages/assessment-tool/services/scoring.service";
import { QuestionType } from "@/pages/assessment-tool/store";

import type { Signal } from "@angular/core";

import type { IQuestionGroup, ISection } from "@/pages/assessment-tool/store";

interface IScoreBand {
	label: "Low" | "Proportional" | "High";
	index: 0 | 1 | 2;
}

interface ISectionResult {
	sectionId: string;
	sectionTitle: string;
	sectionShortTitle: string;
	demandScore: number;
	resourceScore: number;
	demandBand: IScoreBand;
	resourceBand: IScoreBand;
}

interface IMatrixCellDefinition {
	tone: "stress" | "fit" | "readiness";
}

interface ISectionLegendItem {
	index: number;
	sectionId: string;
	sectionTitle: string;
	sectionShortTitle: string;
	color: string;
}

@Component({
	selector: "app-assessment-result",
	templateUrl: "./assessment-result.html",
	styleUrl: "./assessment-result.scss",
	imports: [MatIconModule],
})
export default class AssessmentResult {
	private readonly assessmentService: AssessmentService = inject(AssessmentService);
	private readonly scoringService: ScoringService = inject(ScoringService);

	private readonly matrixCellDefinitions: Record<string, IMatrixCellDefinition> = {
		"High|Low": { tone: "stress" },
		"High|Proportional": { tone: "stress" },
		"High|High": { tone: "fit" },
		"Proportional|Low": { tone: "stress" },
		"Proportional|Proportional": { tone: "fit" },
		"Proportional|High": { tone: "readiness" },
		"Low|Low": { tone: "fit" },
		"Low|Proportional": { tone: "readiness" },
		"Low|High": { tone: "readiness" },
	};
	private readonly sectionColorPalette: readonly string[] = ["#1b4f9a", "#dc4d41", "#2f7f63", "#9e6ad6", "#e08a21", "#3b9ec9", "#ce3f8d", "#588531"];

	public readonly matrixRows: readonly ("High" | "Proportional" | "Low")[] = ["High", "Proportional", "Low"];
	public readonly matrixColumns: readonly ("Low" | "Proportional" | "High")[] = ["Low", "Proportional", "High"];
	public isDownloading = false;

	public readonly sectionResults: Signal<ISectionResult[]> = computed(() => {
		const sections: ISection[] = this.assessmentService.getCurrentSections();
		const scores = this.scoringService.getScores()();

		return sections
			.map((section) => {
				const demandGroup: IQuestionGroup | undefined = section.sectionQuestionGroups.find((group) => group.questionGroupType === QuestionType.DemandQuestion);
				const resourceGroup: IQuestionGroup | undefined = section.sectionQuestionGroups.find((group) => group.questionGroupType === QuestionType.ResourceQuestion);

				if (!demandGroup || !resourceGroup) return null;

				const demandScore: number | undefined = scores[demandGroup.questionGroupId];
				const resourceScore: number | undefined = scores[resourceGroup.questionGroupId];

				if (demandScore === undefined || resourceScore === undefined) return null;

				const cleanTitle = section.sectionTitle.replace(/^Section\s+\d+\s*:\s*/i, "");

				return {
					sectionId: section.sectionId,
					sectionTitle: section.sectionTitle,
					sectionShortTitle: cleanTitle,
					demandScore,
					resourceScore,
					demandBand: this.getBand(demandScore),
					resourceBand: this.getBand(resourceScore),
				} satisfies ISectionResult;
			})
			.filter((section): section is ISectionResult => section !== null);
	});

	public readonly sectionLegendItems: Signal<ISectionLegendItem[]> = computed(() => {
		return this.sectionResults().map((section, index) => ({
			index: index + 1,
			sectionId: section.sectionId,
			sectionTitle: section.sectionTitle,
			sectionShortTitle: section.sectionShortTitle,
			color: this.sectionColorPalette[index % this.sectionColorPalette.length] ?? "#165f8d",
		}));
	});

	public getCellSections(rowLabel: "High" | "Proportional" | "Low", colLabel: "Low" | "Proportional" | "High"): ISectionResult[] {
		return this.sectionResults().filter((section) => section.demandBand.label === rowLabel && section.resourceBand.label === colLabel);
	}

	public getCellDefinition(rowLabel: "High" | "Proportional" | "Low", colLabel: "Low" | "Proportional" | "High"): IMatrixCellDefinition {
		return this.matrixCellDefinitions[`${rowLabel}|${colLabel}`] ?? { tone: "fit" };
	}

	public getCellToneClass(rowLabel: "High" | "Proportional" | "Low", colLabel: "Low" | "Proportional" | "High"): string {
		const definition = this.getCellDefinition(rowLabel, colLabel);
		if (definition.tone === "stress") return "bg-[#efb186]";
		if (definition.tone === "readiness") return "bg-[#ecef9c]";
		return "bg-[#b8dc85]";
	}

	public getScoreWidth(score: number): string {
		const width = ((score - 1) / 8) * 100;
		return `${Math.max(0, Math.min(100, width))}%`;
	}

	public getBandLabel(label: "Low" | "Proportional" | "High"): string {
		if (label === "High") return "High";
		if (label === "Proportional") return "Proportional";
		return "Low";
	}

	public getSectionColor(sectionId: string): string {
		const legendItem = this.sectionLegendItems().find((item) => item.sectionId === sectionId);
		return legendItem?.color ?? "#165f8d";
	}

	public getSectionTooltip(section: ISectionResult): string {
		const legendItem = this.sectionLegendItems().find((item) => item.sectionId === section.sectionId);
		if (!legendItem) return section.sectionTitle;
		return `S${legendItem.index}: ${section.sectionTitle}`;
	}

	public getSectionLegendItem(sectionId: string): ISectionLegendItem | undefined {
		return this.sectionLegendItems().find((item) => item.sectionId === sectionId);
	}

	public downloadPdf(): void {
		if (this.isDownloading) return;

		this.isDownloading = true;

		const clearDownloading = (): void => {
			this.isDownloading = false;
		};

		const printMedia: MediaQueryList = window.matchMedia("print");
		const onMediaChange = (event: MediaQueryListEvent): void => {
			if (!event.matches) {
				printMedia.removeEventListener("change", onMediaChange);
				clearDownloading();
			}
		};

		window.addEventListener(
			"afterprint",
			() => {
				printMedia.removeEventListener("change", onMediaChange);
				clearDownloading();
			},
			{ once: true },
		);

		printMedia.addEventListener("change", onMediaChange);

		requestAnimationFrame(() => {
			window.print();
		});
	}

	private getBand(score: number): IScoreBand {
		if (score <= 3) return { label: "Low", index: 0 };
		if (score <= 6) return { label: "Proportional", index: 1 };
		return { label: "High", index: 2 };
	}
}
