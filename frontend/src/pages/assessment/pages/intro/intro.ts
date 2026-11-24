import { Component, computed, inject, input } from "@angular/core";
import { Router } from "@angular/router";
import { select } from "@ngxs/store";

import { ParticipantTypeState } from "@/api/store/participant-type";
import { SectionFeature } from "@/api/store/section";
import { BackNavigation } from "@/router/directives";

import type { InputSignal, Signal } from "@angular/core";

import type { ParticipantType } from "@/api/store/participant-type";
import type { Section } from "@/api/store/section";
import type { Delegate, Optional } from "@/types";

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

	public readonly participantTypeByCode: Signal<Delegate<ParticipantType, [string]>> = select(ParticipantTypeState.participantTypeByCode);
	public readonly sections = SectionFeature.state(() => [this.participantType()]);

	public readonly currentParticipantType: Signal<ParticipantType> = computed(() => {
		const participantType = this.participantType();
		const participantTypeByCode = this.participantTypeByCode();

		return participantTypeByCode(participantType);
	});

	private readonly router: Router = inject(Router);

	public startAssessment(): void {
		const firstSection: Optional<Section> = this.sections.data().sections.at(0);
		if (!firstSection) throw new Error("No sections found");

		this.router.navigate(["assessment", this.participantType(), firstSection.code]);
	}
}
