import { Directive, input, output } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { take } from "rxjs";

import type { InputSignal, OutputEmitterRef } from "@angular/core";

import type { IAnimation } from "@/animations/types";
import type { Nullable } from "@/types";

@Directive({
	selector: "[appAnimationSequence]",
	exportAs: "sequence",
})
export class AnimationSequence implements IAnimation {
	public readonly appAnimationSequence: InputSignal<readonly IAnimation[]> = input.required();

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		this.animationStart.emit();

		const animations = this.appAnimationSequence();

		const animation = this.getNextAnimation(animations);
		if (!animation) return;

		animation.animateForward();
	}

	public animateBackward(): void {
		this.animationStart.emit();

		const animations = this.appAnimationSequence().toReversed();

		const animation = this.getNextAnimation(animations);
		if (!animation) return;

		animation.animateBackward();
	}

	private getNextAnimation(animations: readonly IAnimation[], index = 0): Nullable<IAnimation> {
		if (index < 0 || index >= animations.length) {
			this.animationFinish.emit();
			return null;
		}

		const animation = animations[index];
		if (!animation) throw new Error(`Animation at index ${index} not found`);

		outputToObservable(animation.animationFinish)
			.pipe(take(1))
			.subscribe(() => this.getNextAnimation(animations, index + 1));

		return animation;
	}
}
