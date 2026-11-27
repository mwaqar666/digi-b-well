import { Component, computed, input, signal } from "@angular/core";
import { select } from "@ngxs/store";

import { QuestionnaireIntro, SectionComponent } from "@/assessment/components";
import { SectionFeature, SectionState } from "@/assessment/states/section";
import { ParticipantTypeFeature, ParticipantTypeState } from "@/store/states/participant-type";

enum QuestionnaireStage {
	Introduction = 2,
	Sections = 4,
}

@Component({
	selector: "app-questionnaire",
	imports: [QuestionnaireIntro, SectionComponent],
	templateUrl: "./questionnaire.html",
	styleUrl: "./questionnaire.scss",
})
export default class Questionnaire {
	// Inputs
	public readonly participantType = input.required<string>();

	// States
	public readonly participantTypeState = ParticipantTypeFeature.state();
	public readonly sectionState = SectionFeature.state(() => [this.participantType()]);

	// States
	public readonly questionnaireStageEnum = QuestionnaireStage;
	public readonly questionnaireStage = signal(QuestionnaireStage.Introduction);

	// Selectors
	public readonly allSectionsSelector = select(SectionState.allSections);
	public readonly sectionQuestionCountSelector = select(SectionState.sectionQuestionCount);
	public readonly participantTypeByCodeSelector = select(ParticipantTypeState.participantTypeByCode);

	// Computed (Used in templates)
	public readonly currentParticipantType = computed(() => {
		const participantType = this.participantType();
		const byCode = this.participantTypeByCodeSelector();

		return byCode(participantType);
	});

	// Methods
	public startSectionQuestionnaire(): void {
		this.questionnaireStage.set(QuestionnaireStage.Sections);
	}
}
