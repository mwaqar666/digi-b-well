import { Directive, input, output } from "@angular/core";

import type { InputSignal, OutputEmitterRef } from "@angular/core";

import type { IAnimation, TAnimationDirection } from "@/animations/types";
import type { Nullable } from "@/types";

export type TPauseDirection = TAnimationDirection | "both";

@Directive({
	selector: "[appPauseAnimation]",
	exportAs: "pause",
})
export class PauseAnimation implements IAnimation {
	public readonly pauseDirection: InputSignal<TPauseDirection> = input.required<TPauseDirection>();
	public readonly initialState: InputSignal<TAnimationDirection> = input<TAnimationDirection>("forward");

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	private pausedDirection: Nullable<TAnimationDirection> = null;
	private settledDirection: Nullable<TAnimationDirection> = null;

	public animateForward(): void {
		this.handleStep("forward");
	}

	public animateBackward(): void {
		this.handleStep("backward");
	}

	public resume(): void {
		if (!this.pausedDirection) return;

		this.settledDirection = this.pausedDirection;
		this.pausedDirection = null;
		this.animationFinish.emit();
	}

	private handleStep(direction: TAnimationDirection): void {
		this.settledDirection ??= this.initialState() === "forward" ? "backward" : "forward";

		if (this.pausedDirection === direction) return;

		if (!this.pausedDirection && this.settledDirection === direction) return;

		// Only emit animationStart if entering the gate fresh (not reversing out of an active pause)
		if (this.pausedDirection === null) this.animationStart.emit();

		const shouldPause = this.pauseDirection() === "both" || this.pauseDirection() === direction;

		if (shouldPause) {
			this.pausedDirection = direction;
			return;
		}

		this.pausedDirection = null;
		this.settledDirection = direction;
		this.animationFinish.emit();
	}
}
