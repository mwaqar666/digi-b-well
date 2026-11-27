import { Component, input, signal } from "@angular/core";
import { select } from "@ngxs/store";

import { ProgressBar, SectionIntro } from "@/assessment/components";
import { SectionState } from "@/assessment/states/section";

import type { Section } from "@/assessment/states/section";
import type { ParticipantType } from "@/store/states/participant-type";

enum SectionStage {
	Introduction = 2,
	Questions = 4,
}

@Component({
	selector: "app-section-component",
	templateUrl: "./section.html",
	styleUrl: "./section.scss",
	imports: [SectionIntro, ProgressBar],
	host: {
		class: "flex flex-1",
	},
})
export class SectionComponent {
	// Inputs
	public readonly sections = input.required<Section[]>();
	public readonly questionCount = input.required<number>();
	public readonly participantType = input.required<ParticipantType>();

	// States
	public readonly sectionStageEnum = SectionStage;
	public readonly sectionStage = signal(SectionStage.Introduction);

	// Selectors
	public readonly sectionsWithSelectedLanguageTranslationSelector = select(SectionState.sectionsWithSelectedLanguageTranslation);
}
