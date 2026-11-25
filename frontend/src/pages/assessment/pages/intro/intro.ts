import { Component, computed, inject, input } from "@angular/core";
import { Router } from "@angular/router";
import { select } from "@ngxs/store";

import { SectionFeature, SectionState } from "@/assessment/states/section";
import { BackwardNavigation } from "@/router/directives";
import { ParticipantTypeFeature, ParticipantTypeState } from "@/store/states/participant-type";

import type { InputSignal } from "@angular/core";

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

	public readonly firstSection = select(SectionState.firstSection);
	public readonly sectionByCode = select(SectionState.sectionByCode);
	public readonly participantTypeByCode = select(ParticipantTypeState.participantTypeByCode);

	public readonly currentParticipantType = computed(() => {
		const participantType = this.participantType();
		const byCode = this.participantTypeByCode();

		return byCode(participantType);
	});

	private readonly router: Router = inject(Router);

	public startAssessment(): void {
		const firstSection = this.firstSection();
		if (!firstSection) throw new Error("No sections found");

		this.router.navigate(["assessment", this.participantType(), firstSection.code]);
	}
}
