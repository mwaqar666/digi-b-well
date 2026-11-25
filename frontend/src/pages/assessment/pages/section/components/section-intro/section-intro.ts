import { Component, input, output } from "@angular/core";

import type { SectionTranslation } from "@/assessment/states/section";

@Component({
	selector: "app-section-intro",
	templateUrl: "./section-intro.html",
	styleUrl: "./section-intro.scss",
})
export class SectionIntro {
	public readonly sectionTranslation = input.required<SectionTranslation>();

	public readonly back = output<void>();
	public readonly continue = output<void>();
}
