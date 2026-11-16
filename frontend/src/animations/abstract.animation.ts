import { computed, Directive, ElementRef, inject, input, output } from "@angular/core";

import type { InputSignal, OnDestroy, OutputEmitterRef, Signal } from "@angular/core";

import type { IAnimation, TAnimationDirection, TAnimationKeyframes, TTimingFunction } from "@/animations/types";
import type { Dictionary, Nullable } from "@/types";

@Directive({
	host: { "[style]": "elementStyles()" },
})
export abstract class AbstractAnimation implements OnDestroy, IAnimation {
	public readonly duration: InputSignal<number> = input<number>(750);
	public readonly easing: InputSignal<TTimingFunction> = input<TTimingFunction>("ease-out");
	public readonly initialState: InputSignal<TAnimationDirection> = input<TAnimationDirection>("forward");

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	protected abstract readonly keyframes: Signal<TAnimationKeyframes>;

	protected readonly elementStyles: Signal<Dictionary<string, string>> = computed(() => {
		const forwardKeyFrames = this.keyframes()[0] ?? {};
		const backwardKeyFrames = this.keyframes().at(-1) ?? {};

		return this.initialState() === "forward" ? forwardKeyFrames : backwardKeyFrames;
	});

	private readonly elementRef: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

	private isDestroyed = false;
	private currentAnimation: Nullable<Animation> = null;
	private currentDirection: Nullable<TAnimationDirection> = null;
	private settledDirection: Nullable<TAnimationDirection> = null;

	public ngOnDestroy(): void {
		this.isDestroyed = true;

		if (this.currentAnimation) this.currentAnimation.cancel();
	}

	public animateForward(): void {
		const keyFrames = this.keyframes();

		this.animateElement(keyFrames, "forward");
	}

	public animateBackward(): void {
		const keyFrames = this.keyframes().toReversed();

		this.animateElement(keyFrames, "backward");
	}

	private animateElement(keyFrames: Dictionary<string, string>[], direction: TAnimationDirection): void {
		this.settledDirection ??= this.initialState() === "forward" ? "backward" : "forward";

		if (this.currentAnimation && this.currentDirection === direction) return;
		if (!this.currentAnimation && this.settledDirection === direction) return;

		if (this.currentAnimation) {
			this.currentDirection = direction;
			this.currentAnimation.reverse();

			return;
		}

		this.currentDirection = direction;

		const animationKeyFrames = new KeyframeEffect(this.elementRef.nativeElement, keyFrames, this.animationOptions());
		this.currentAnimation = new Animation(animationKeyFrames);

		this.currentAnimation.finished
			.then(() => {
				if (this.isDestroyed) return;

				this.settledDirection = direction;
				this.currentAnimation = null;
				this.currentDirection = null;
				this.animationFinish.emit();
			})
			.catch(() => {
				// Gracefully catch the AbortError naturally thrown when .cancel() is explicitly called!
			});

		this.animationStart.emit();
		this.currentAnimation.play();
	}

	private animationOptions(): KeyframeAnimationOptions {
		return {
			duration: this.duration(),
			easing: this.easing(),
			fill: "forwards",
		};
	}
}
