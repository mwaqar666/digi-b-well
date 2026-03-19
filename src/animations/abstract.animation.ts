import { Directive, ElementRef, inject, input, InputSignal, output, OutputEmitterRef, Signal } from "@angular/core";

import type { IAnimation, IAnimationKeyframes, TAnimationDirection, TTimingFunction } from "@/animations/types";
import type { Dictionary } from "@/types";

@Directive({
	host: { "[style]": "initialStyles" },
})
export abstract class AbstractAnimation implements IAnimation {
	public readonly duration: InputSignal<number> = input<number>(500);
	public readonly easing: InputSignal<TTimingFunction> = input<TTimingFunction>("ease-out");

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	protected readonly el: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

	protected abstract readonly keyframes: Signal<IAnimationKeyframes>;

	protected get initialStyles(): Dictionary<string, string> {
		return this.keyframes().in[0] ?? {};
	}

	public animate(direction: TAnimationDirection): void {
		const animationOptions: KeyframeAnimationOptions = {
			duration: this.duration(),
			easing: this.easing(),
			fill: "forwards",
		};

		const frames = direction === "forward" ? this.keyframes().in : this.keyframes().out;

		this.onAnimationStart.emit();

		const animation: Animation = this.el.nativeElement.animate(frames, animationOptions);

		animation.finished.then(() => this.onAnimationFinish.emit());
	}
}
