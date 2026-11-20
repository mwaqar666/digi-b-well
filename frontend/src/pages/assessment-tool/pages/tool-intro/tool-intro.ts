import { Component, HostBinding, input } from "@angular/core";

import type { InputSignal } from "@angular/core";

@Component({
	selector: "app-tool-intro",
	templateUrl: "./tool-intro.html",
	styleUrl: "./tool-intro.scss",
})
export class ToolIntro {
	@HostBinding("class") public readonly hostClass = "flex flex-1";

	public readonly participantType: InputSignal<string> = input.required<string>();
}
