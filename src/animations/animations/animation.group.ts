import { Directive, input, InputSignal, output, OutputEmitterRef } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { forkJoin, take } from "rxjs";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[animationGroup]",
	exportAs: "group",
})
export class AnimationGroup implements IAnimation {
	public readonly animationGroup: InputSignal<IAnimation[]> = input.required();

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	public animateForward(): void {
		const animations = this.getAnimations();

		this.handleAnimationEvents(animations);

		animations.forEach((x) => x.animateForward());
	}

	public animateBackward(): void {
		const animations = this.getAnimations(true);

		this.handleAnimationEvents(animations);

		animations.forEach((x) => x.animateBackward());
	}

	private getAnimations(reverse: boolean = false): IAnimation[] {
		const animations = this.animationGroup();

		return reverse ? [...animations].reverse() : animations;
	}

	private handleAnimationEvents(animations: IAnimation[]): void {
		this.onAnimationStart.emit();

		const afterEachAnimation = (x: IAnimation) => outputToObservable(x.onAnimationFinish).pipe(take(1));
		forkJoin(animations.map(afterEachAnimation)).subscribe(() => this.onAnimationFinish.emit());
	}
}
