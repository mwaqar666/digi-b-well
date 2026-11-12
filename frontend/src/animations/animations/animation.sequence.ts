import { Directive, input, output } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { take } from "rxjs";

import type { InputSignal, OutputEmitterRef } from "@angular/core";
import type { Observable } from "rxjs";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[appAnimationSequence]",
	exportAs: "sequence",
})
export class AnimationSequence implements IAnimation {
	public readonly appAnimationSequence: InputSignal<IAnimation[]> = input.required();

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		this.animationStart.emit();

		this.playForwardAnimation();
	}

	public animateBackward(): void {
		this.animationStart.emit();

		this.playBackwardAnimation();
	}

	private playForwardAnimation(index = 0): void {
		const animations = this.getAnimations();

		const animationFinished = this.handleAnimationFinish(index, animations);
		if (animationFinished) return;

		const currentAnimation = this.getCurrentAnimation(index, animations);

		this.afterAnimationFinish(currentAnimation).subscribe(() => this.playForwardAnimation(index + 1));

		currentAnimation.animateForward();
	}

	private playBackwardAnimation(index = 0): void {
		const animations = this.getAnimations(true);

		const animationFinished = this.handleAnimationFinish(index, animations);
		if (animationFinished) return;

		const currentAnimation = this.getCurrentAnimation(index, animations);

		this.afterAnimationFinish(currentAnimation).subscribe(() => this.playBackwardAnimation(index + 1));

		currentAnimation.animateBackward();
	}

	private getAnimations(reverse = false): IAnimation[] {
		const animations = this.appAnimationSequence();

		return reverse ? [...animations].reverse() : animations;
	}

	private handleAnimationFinish(index: number, animations: IAnimation[]): boolean {
		if (index < 0 || index >= animations.length) {
			this.animationFinish.emit();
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
		return outputToObservable(currentAnimation.animationFinish).pipe(take(1));
	}
}
