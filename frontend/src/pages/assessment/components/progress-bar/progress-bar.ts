import { Component, computed, input } from "@angular/core";

import type { InputSignal, Signal } from "@angular/core";

@Component({
	selector: "app-progress-bar",
	templateUrl: "./progress-bar.html",
	styleUrl: "./progress-bar.scss",
})
export class ProgressBar {
	/** The progress percentage, as a number between 0 and 100. */
	public readonly progressPercent: InputSignal<number> = input.required<number>();

	public readonly clampedPercent: Signal<number> = computed(() => {
		let progress = Math.round(this.progressPercent());
		progress = Math.max(0, progress);
		return Math.min(100, progress);
	});
}
