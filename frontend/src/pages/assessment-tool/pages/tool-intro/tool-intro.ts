import { Component, computed, HostBinding, inject, input } from "@angular/core";
import { Router } from "@angular/router";
import { select } from "@ngxs/store";

import { ParticipantTypeState, SectionState } from "@/api/store";
import { BackNavigation } from "@/router/directives";

import type { InputSignal, Signal } from "@angular/core";

import type { ParticipantType, Section } from "@/api/models";
import type { Delegate, Optional } from "@/types";

@Component({
	selector: "app-tool-intro",
	templateUrl: "./tool-intro.html",
	styleUrl: "./tool-intro.scss",
	imports: [BackNavigation],
})
export default class ToolIntro {
	@HostBinding("class") public readonly hostClass = "flex flex-1";

	public readonly participantTypeByCode: Signal<Delegate<ParticipantType, [string]>> = select(ParticipantTypeState.participantTypeByCode);
	public readonly sections: Signal<Section[]> = select(SectionState.slices.data);

	public readonly participantType: InputSignal<string> = input.required<string>();

	public readonly currentParticipantType: Signal<ParticipantType> = computed(() => {
		const participantType = this.participantType();
		const participantTypeByCode = this.participantTypeByCode();

		return participantTypeByCode(participantType);
	});

	private readonly router: Router = inject(Router);

	public startAssessment(): void {
		const firstSection: Optional<Section> = this.sections().at(0);
		if (!firstSection) throw new Error("No sections found");

		this.router.navigate(["assessment-tool", this.participantType(), firstSection.code]);
	}
}
