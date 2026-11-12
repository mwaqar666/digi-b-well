import { Directive, input, output } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { forkJoin, take } from "rxjs";

import type { InputSignal, OutputEmitterRef } from "@angular/core";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[appAnimationGroup]",
	exportAs: "group",
})
export class AnimationGroup implements IAnimation {
	public readonly appAnimationGroup: InputSignal<IAnimation[]> = input.required();

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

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

	private getAnimations(reverse = false): IAnimation[] {
		const animations = this.appAnimationGroup();

		return reverse ? [...animations].reverse() : animations;
	}

	private handleAnimationEvents(animations: IAnimation[]): void {
		this.animationStart.emit();

		const afterEachAnimation = (x: IAnimation) => outputToObservable(x.animationFinish).pipe(take(1));
		forkJoin(animations.map(afterEachAnimation)).subscribe(() => this.animationFinish.emit());
	}
}
