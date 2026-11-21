import { Component, computed, HostBinding, input } from "@angular/core";
import { select } from "@ngxs/store";

import { ParticipantTypeState } from "@/api/store";

@Component({
	selector: "app-tool-intro",
	templateUrl: "./tool-intro.html",
	styleUrl: "./tool-intro.scss",
})
export default class ToolIntro {
	@HostBinding("class") public readonly hostClass = "flex flex-1";

	public readonly participantTypeByCode = select(ParticipantTypeState.participantTypeByCode);

	public readonly participantType = input.required<string>();

	public readonly currentParticipantType = computed(() => {
		const participantType = this.participantType();
		const participantTypeByCode = this.participantTypeByCode();

		return participantTypeByCode(participantType);
	});
}
