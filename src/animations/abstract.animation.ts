import { Directive, ElementRef, inject, input, InputSignal, output, OutputEmitterRef, Signal } from "@angular/core";

import type { IAnimation, IAnimationKeyframes, TTimingFunction } from "@/animations/types";
import type { Dictionary } from "@/types";

@Directive({
	host: { "[style]": "initialElementStyles" },
})
export abstract class AbstractAnimation implements IAnimation {
	public readonly duration: InputSignal<number> = input<number>(500);
	public readonly easing: InputSignal<TTimingFunction> = input<TTimingFunction>("ease-out");
	public readonly initialState: InputSignal<"in" | "out"> = input<"in" | "out">("in");

	public readonly onAnimationStart: OutputEmitterRef<void> = output<void>();
	public readonly onAnimationFinish: OutputEmitterRef<void> = output<void>();

	protected readonly el: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

	protected abstract readonly keyframes: Signal<IAnimationKeyframes>;

	private currentState: "in" | "out" = this.initialState();

	protected get initialElementStyles(): Dictionary<string, string> {
		const keyframes = this.keyframes();

		const inStateKeyframes = keyframes.in[0] ?? {};
		const outStateKeyframes = keyframes.out[0] ?? {};

		return this.currentState === "in" ? inStateKeyframes : outStateKeyframes;
	}

	public animateForward(): void {
		const frames = this.keyframes().in;

		this.animateElement(frames, "out");
	}

	public animateBackward(): void {
		const frames = this.keyframes().out;

		this.animateElement(frames, "in");
	}

	private getAnimationOptions(): KeyframeAnimationOptions {
		return {
			duration: this.duration(),
			easing: this.easing(),
			fill: "forwards",
		};
	}

	private animateElement(frames: Dictionary<string, string>[], finalState: "in" | "out"): void {
		const animationOptions: KeyframeAnimationOptions = this.getAnimationOptions();

		this.onAnimationStart.emit();

		const animation: Animation = this.el.nativeElement.animate(frames, animationOptions);

		animation.finished.then(() => {
			this.currentState = finalState;

			this.onAnimationFinish.emit();
		});
	}
}
