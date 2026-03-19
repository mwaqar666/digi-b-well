import { Directive, input, InputSignal, output, OutputEmitterRef } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { forkJoin, take } from "rxjs";

import type { IAnimation, TAnimationDirection } from "@/animations/types";

@Directive({
	selector: "[animationGroup]",
	exportAs: "group",
})
export class AnimationGroup implements IAnimation {
	public readonly animationGroup: InputSignal<IAnimation[]> = input.required();

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	public animate(direction: TAnimationDirection): void {
		const animations = this.animationGroup();
		this.onAnimationStart.emit();

		const afterEachAnimation = (x: IAnimation) => outputToObservable(x.onAnimationFinish).pipe(take(1));
		forkJoin(animations.map(afterEachAnimation)).subscribe(() => this.onAnimationFinish.emit());

		animations.forEach((x) => x.animate(direction));
	}
}
