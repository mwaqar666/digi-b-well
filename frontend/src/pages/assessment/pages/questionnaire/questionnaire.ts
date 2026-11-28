import { Component, computed, effect, input, signal } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { QuestionnaireIntro } from "@/assessment/components/questionnaire-intro/questionnaire-intro";
import { QuestionnaireSection } from "@/assessment/components/questionnaire-section/questionnaire-section";
import { AssessmentActions } from "@/assessment/states/assessment";
import { SectionFeature } from "@/assessment/states/section";
import { ParticipantTypeFeature, ParticipantTypeState } from "@/store/states/participant-type";

enum QuestionnaireStage {
	Introduction = 2,
	Sections = 4,
}

@Component({
	selector: "app-questionnaire",
	imports: [QuestionnaireIntro, QuestionnaireSection],
	templateUrl: "./questionnaire.html",
	styleUrl: "./questionnaire.scss",
	host: {
		class: "flex flex-1",
	},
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
	public readonly participantTypeByCodeSelector = select(ParticipantTypeState.participantTypeByCode);

	// Computed (Used in templates)
	public readonly currentParticipantType = computed(() => {
		const participantType = this.participantType();
		const byCode = this.participantTypeByCodeSelector();

		return byCode(participantType);
	});

	// Actions
	private readonly setParticipantTypeDispatcher = dispatch(AssessmentActions.SetParticipantType);

	public constructor() {
		effect(() => {
			const participantType = this.participantType();
			this.setParticipantTypeDispatcher(participantType);
		});
	}

	// Methods
	public toSectionQuestionnaire(): void {
		this.questionnaireStage.set(QuestionnaireStage.Sections);
	}

	public toQuestionnaireIntro(): void {
		this.questionnaireStage.set(QuestionnaireStage.Introduction);
	}
}
