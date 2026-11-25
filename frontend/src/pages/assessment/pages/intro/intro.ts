import { Component, computed, inject, input } from "@angular/core";
import { Router } from "@angular/router";

import { SectionFeature } from "@/assessment/states/section";
import { BackwardNavigation } from "@/router/directives";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

import type { InputSignal } from "@angular/core";

import type { Section } from "@/assessment/states/section";
import type { Optional } from "@/types";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [BackwardNavigation],
	host: {
		class: "flex flex-1",
	},
})
export default class Intro {
	public readonly participantType: InputSignal<string> = input.required<string>();

	public readonly sections = SectionFeature.state(() => [this.participantType()]);
	public readonly participantTypes = ParticipantTypeFeature.state();

	public readonly currentParticipantType = computed(() => {
		const participantType = this.participantType();
		const participantTypes = this.participantTypes.data();

		return participantTypes.participantTypes.find((pt) => pt.code === participantType) ?? null;
	});

	private readonly router: Router = inject(Router);

	public startAssessment(): void {
		const firstSection: Optional<Section> = this.sections.data().sections.at(0);
		if (!firstSection) throw new Error("No sections found");

		this.router.navigate(["assessment", this.participantType(), firstSection.code]);
	}
}
