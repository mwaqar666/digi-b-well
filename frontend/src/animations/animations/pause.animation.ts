import { Directive, input, output } from "@angular/core";

import type { OutputEmitterRef } from "@angular/core";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[appPauseAnimation]",
	exportAs: "pause",
})
export class PauseAnimation implements IAnimation {
	public readonly pauseDirection = input.required<"forward" | "backward" | "both">();

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		this.animationStart.emit();

		if (this.pauseDirection() === "backward") {
			this.animationFinish.emit();
		}
	}

	public animateBackward(): void {
		this.animationStart.emit();

		if (this.pauseDirection() === "forward") {
			this.animationFinish.emit();
		}
	}

	public resume(): void {
		this.animationFinish.emit();
	}
}
