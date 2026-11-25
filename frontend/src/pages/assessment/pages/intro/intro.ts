import { Component, computed, inject, input } from "@angular/core";
import { Router } from "@angular/router";

import { SectionFeature } from "@/pages/assessment/states/section";
import { BackNavigation } from "@/router/directives";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

import type { InputSignal, Signal } from "@angular/core";

import type { Section } from "@/pages/assessment/states/section";
import type { ParticipantType } from "@/store/states/participant-type";
import type { Optional } from "@/types";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [BackNavigation],
	host: {
		class: "flex flex-1",
	},
})
export default class Intro {
	public readonly participantType: InputSignal<string> = input.required<string>();

	public readonly sections = SectionFeature.state(() => [this.participantType()]);
	public readonly participantTypes = ParticipantTypeFeature.state();

	public readonly currentParticipantType: Signal<ParticipantType> = computed(() => {
		const participantType = this.participantType();
		const participantTypes = this.participantTypes.data();

		const currentParticipantType = participantTypes.participantTypes.find((pt) => pt.code === participantType) || null;
		if (currentParticipantType) return currentParticipantType;

		throw new Error(`Participant type with code "${participantType}" not found`);
	});

	private readonly router: Router = inject(Router);

	public startAssessment(): void {
		const firstSection: Optional<Section> = this.sections.data().sections.at(0);
		if (!firstSection) throw new Error("No sections found");

		this.router.navigate(["assessment", this.participantType(), firstSection.code]);
	}
}
