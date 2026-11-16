import { Directive, effect, input, output } from "@angular/core";

import type { InputSignal, OutputEmitterRef, OutputRefSubscription } from "@angular/core";

import type { IAnimation, TAnimationDirection } from "@/animations/types";
import type { Nullable } from "@/types";

@Directive({
	selector: "[appAnimationSequence]",
	exportAs: "sequence",
})
export class AnimationSequence implements IAnimation {
	public readonly appAnimationSequence: InputSignal<readonly IAnimation[]> = input.required();
	public readonly initialState: InputSignal<TAnimationDirection> = input<TAnimationDirection>("forward");

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	private currentIndex: Nullable<number> = null;
	private currentDirection: Nullable<TAnimationDirection> = null;
	private settledDirection: Nullable<TAnimationDirection> = null;
	private activeStepSubscription: Nullable<OutputRefSubscription> = null;

	public constructor() {
		effect((onCleanup) => {
			this.appAnimationSequence();
			this.resetSequence();

			onCleanup(() => this.resetSequence());
		});
	}

	public animateForward(): void {
		this.playAnimationSequence("forward");
	}

	public animateBackward(): void {
		this.playAnimationSequence("backward");
	}

	private playAnimationSequence(direction: TAnimationDirection): void {
		this.settledDirection ??= this.initialState() === "forward" ? "backward" : "forward";

		if (this.currentDirection === direction) return;
		if (this.currentIndex === null && this.settledDirection === direction) return;

		const animations = this.appAnimationSequence();

		if (animations.length === 0) {
			this.settledDirection = direction;
			this.animationStart.emit();
			this.animationFinish.emit();

			return;
		}

		if (this.currentIndex === null) {
			this.animationStart.emit();

			this.currentIndex = direction === "forward" ? 0 : animations.length - 1;
		}

		this.currentDirection = direction;

		this.runStep(animations, this.currentIndex, direction);
	}

	private runStep(animations: readonly IAnimation[], index: number, direction: TAnimationDirection): void {
		this.clearActiveSubscription();

		if (index < 0 || index >= animations.length) {
			this.settledDirection = direction;
			this.currentIndex = null;
			this.currentDirection = null;
			this.animationFinish.emit();

			return;
		}

		this.currentIndex = index;

		const animation = animations[index];
		if (!animation) return;

		this.activeStepSubscription = animation.animationFinish.subscribe(() => {
			const nextIndex = direction === "forward" ? index + 1 : index - 1;

			this.runStep(animations, nextIndex, direction);
		});

		direction === "forward" ? animation.animateForward() : animation.animateBackward();
	}

	private resetSequence(): void {
		this.clearActiveSubscription();
		this.currentIndex = null;
		this.currentDirection = null;
		this.settledDirection = null;
	}

	private clearActiveSubscription(): void {
		if (!this.activeStepSubscription) return;

		this.activeStepSubscription.unsubscribe();
		this.activeStepSubscription = null;
	}
}
