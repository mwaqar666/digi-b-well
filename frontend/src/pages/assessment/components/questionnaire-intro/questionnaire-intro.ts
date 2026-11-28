import { Component, input, output } from "@angular/core";

import { BackwardNavigation } from "@/router/directives";

import type { ParticipantType } from "@/store/states/participant-type";

@Component({
	selector: "app-questionnaire-intro",
	templateUrl: "./questionnaire-intro.html",
	styleUrl: "./questionnaire-intro.scss",
	imports: [BackwardNavigation],
})
export class QuestionnaireIntro {
	// Inputs
	public readonly participantType = input.required<ParticipantType>();

	// Outputs
	public readonly continue = output<void>();
}
