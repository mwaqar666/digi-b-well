import { Component, input } from "@angular/core";

import type { SectionTranslation } from "@/pages/assessment/states/section";

@Component({
	selector: "app-section-intro",
	templateUrl: "./section-intro.html",
	styleUrl: "./section-intro.scss",
})
export class SectionIntro {
	public readonly sectionTranslation = input.required<SectionTranslation>();
}
