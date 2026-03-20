import { Directive, input, InputSignal, output, OutputEmitterRef } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { Observable, take } from "rxjs";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[animationSequence]",
	exportAs: "sequence",
})
export class AnimationSequence implements IAnimation {
	public readonly animationSequence: InputSignal<IAnimation[]> = input.required();

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		this.onAnimationStart.emit();

		this.playForwardAnimation();
	}

	public animateBackward(): void {
		this.onAnimationStart.emit();

		this.playBackwardAnimation();
	}

	private playForwardAnimation(index: number = 0): void {
		const animations = this.getAnimations();

		const animationFinished = this.handleAnimationFinish(index, animations);
		if (animationFinished) return;

		const currentAnimation = this.getCurrentAnimation(index, animations);

		this.afterAnimationFinish(currentAnimation).subscribe(() => this.playForwardAnimation(index + 1));

		currentAnimation.animateForward();
	}

	private playBackwardAnimation(index: number = 0): void {
		const animations = this.getAnimations(true);

		const animationFinished = this.handleAnimationFinish(index, animations);
		if (animationFinished) return;

		const currentAnimation = this.getCurrentAnimation(index, animations);

		this.afterAnimationFinish(currentAnimation).subscribe(() => this.playBackwardAnimation(index + 1));

		currentAnimation.animateBackward();
	}

	private getAnimations(reverse: boolean = false): IAnimation[] {
		const animations = this.animationSequence();

		return reverse ? [...animations].reverse() : animations;
	}

	private handleAnimationFinish(index: number, animations: IAnimation[]): boolean {
		if (index < 0 || index >= animations.length) {
			this.onAnimationFinish.emit();
			return true;
		}

		return false;
	}

	private getCurrentAnimation(index: number, animations: IAnimation[]): IAnimation {
		const currentAnimation = animations[index];

		if (currentAnimation) return currentAnimation;

		throw new Error(`Animation at index ${index} not found`);
	}

	private afterAnimationFinish(currentAnimation: IAnimation): Observable<void> {
		return outputToObservable(currentAnimation.onAnimationFinish).pipe(take(1));
	}
}
