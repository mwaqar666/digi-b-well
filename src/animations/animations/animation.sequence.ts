import { Directive, input, InputSignal, output, OutputEmitterRef } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { take } from "rxjs";

import type { IAnimation, TAnimationDirection } from "@/animations/types";

@Directive({
	selector: "[animationSequence]",
	exportAs: "sequence",
})
export class AnimationSequence implements IAnimation {
	public readonly animationSequence: InputSignal<IAnimation[]> = input.required();

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	public animate(direction: TAnimationDirection): void {
		const animations = this.animationSequence();
		this.onAnimationStart.emit();

		const index = direction === "forward" ? 0 : animations.length - 1;
		this.playAnimation(index, direction);
	}

	private playAnimation(index: number, direction: TAnimationDirection): void {
		const list = this.animationSequence();
		if (index < 0 || index >= list.length) {
			this.onAnimationFinish.emit();
			return;
		}

		const current = list[index];
		if (!current) return;

		outputToObservable(current.onAnimationFinish)
			.pipe(take(1))
			.subscribe(() => this.playAnimation(direction === "forward" ? ++index : --index, direction));

		current.animate(direction);
	}
}
