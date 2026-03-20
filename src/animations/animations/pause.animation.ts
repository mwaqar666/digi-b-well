import { Directive, input, output, OutputEmitterRef } from "@angular/core";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[pauseAnimation]",
	exportAs: "pause",
})
export class PauseAnimation implements IAnimation {
	public readonly pauseDirection = input.required<"forward" | "backward" | "both">();

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		this.onAnimationStart.emit();

		if (this.pauseDirection() === "backward") {
			this.onAnimationFinish.emit();
		}
	}

	public animateBackward(): void {
		this.onAnimationStart.emit();

		if (this.pauseDirection() === "forward") {
			this.onAnimationFinish.emit();
		}
	}

	public resume(): void {
		this.onAnimationFinish.emit();
	}
}
