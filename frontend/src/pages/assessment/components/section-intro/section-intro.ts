import { Component, computed, input, output } from "@angular/core";

import type { SectionWithOneTranslation } from "@/assessment/states/section";

@Component({
	selector: "app-section-intro",
	templateUrl: "./section-intro.html",
	styleUrl: "./section-intro.scss",
})
export class SectionIntro {
	public readonly sectionIndex = input.required<number>();
	public readonly section = input.required<SectionWithOneTranslation>();

	public readonly back = output<void>();
	public readonly continue = output<void>();

	public readonly sectionNumber = computed(() => {
		return `Section ${(this.sectionIndex() + 1).toString().padStart(2, "0")}`;
	});
}
