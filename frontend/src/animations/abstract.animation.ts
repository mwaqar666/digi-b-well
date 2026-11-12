import { computed, DestroyRef, Directive, ElementRef, inject, input, output, signal } from "@angular/core";

import type { InputSignal, OnInit, OutputEmitterRef, Signal, WritableSignal } from "@angular/core";

import type { IAnimation, IAnimationKeyframes, TTimingFunction } from "@/animations/types";
import type { Dictionary } from "@/types";

@Directive({
	host: { "[style]": "elementStyles()" },
})
export abstract class AbstractAnimation implements OnInit, IAnimation {
	public readonly duration: InputSignal<number> = input<number>(750);
	public readonly easing: InputSignal<TTimingFunction> = input<TTimingFunction>("ease-out");
	public readonly initialState: InputSignal<"in" | "out"> = input<"in" | "out">("in");

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	protected abstract readonly keyframes: Signal<IAnimationKeyframes>;

	protected readonly elementStyles: Signal<Dictionary<string, string>> = computed(() => {
		const keyframes = this.keyframes();
		const currentState = this.currentState();

		const inStateKeyframes = keyframes.in[0] ?? {};
		const outStateKeyframes = keyframes.out[0] ?? {};

		return currentState === "in" ? inStateKeyframes : outStateKeyframes;
	});

	private readonly destroyRef: DestroyRef = inject(DestroyRef);
	private readonly elementRef: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

	private readonly isDestroyed: WritableSignal<boolean> = signal(false);
	private readonly currentState: WritableSignal<"in" | "out"> = signal("in");

	private activeAnimation: Animation | null = null;

	public constructor() {
		this.destroyRef.onDestroy(() => {
			this.isDestroyed.set(true);
			this.elementRef.nativeElement.getAnimations().forEach((animation) => animation.cancel());
		});
	}

	public ngOnInit(): void {
		this.currentState.set(this.initialState());
	}

	public animateForward(): void {
		const frames = this.keyframes().in;

		this.animateElement(frames, "out");
	}

	public animateBackward(): void {
		const frames = this.keyframes().out;

		this.animateElement(frames, "in");
	}

	private animateElement(frames: Dictionary<string, string>[], finalState: "in" | "out"): void {
		if (this.activeAnimation) {
			this.activeAnimation.cancel();
		}

		this.animationStart.emit();

		this.activeAnimation = this.elementRef.nativeElement.animate(frames, this.getAnimationOptions());

		this.activeAnimation.finished
			.then(() => {
				if (this.isDestroyed()) return;

				this.activeAnimation = null;
				this.currentState.set(finalState);

				this.animationFinish.emit();
			})
			.catch(() => {
				// Gracefully catch the AbortError naturally thrown when .cancel() is explicitly called!
			});
	}

	private getAnimationOptions(): KeyframeAnimationOptions {
		return {
			duration: this.duration(),
			easing: this.easing(),
			fill: "forwards",
		};
	}
}
