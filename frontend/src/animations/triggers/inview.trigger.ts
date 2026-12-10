import { afterNextRender, booleanAttribute, Directive, effect, ElementRef, inject, Injector, input } from "@angular/core";

import type { InputSignal, InputSignalWithTransform, OutputRefSubscription } from "@angular/core";

import type { IAnimation } from "@/animations/types";
import type { Nullable } from "@/types";

@Directive({
	selector: "[appInViewTrigger]",
})
export class InViewTrigger {
	public readonly appInViewTrigger: InputSignal<IAnimation> = input.required();
	public readonly triggerOnce: InputSignalWithTransform<boolean, string> = input<boolean, string>(false, { transform: booleanAttribute });
	public readonly threshold: InputSignal<number> = input<number>(0.25);

	private readonly el: ElementRef = inject(ElementRef);
	private readonly injector: Injector = inject(Injector);

	private observer: Nullable<IntersectionObserver> = null;
	private finishSubscription: Nullable<OutputRefSubscription> = null;
	private hasEnteredViewport = false;

	public constructor() {
		afterNextRender(() => {
			effect(
				(onCleanup) => {
					this.initializeObserver();

					onCleanup(() => this.cleanup());
				},
				{ injector: this.injector },
			);
		});
	}

	private initializeObserver(): void {
		const animation = this.appInViewTrigger();
		const threshold = this.threshold();

		this.hasEnteredViewport = false;

		this.finishSubscription = animation.animationFinish.subscribe(() => this.handleAnimationFinish());
		this.observer = new IntersectionObserver((entries) => this.handleEntries(entries), { threshold });
		this.observer.observe(this.el.nativeElement);
	}

	private handleEntries(entries: IntersectionObserverEntry[]): void {
		const animation = this.appInViewTrigger();
		const triggerOnce = this.triggerOnce();

		for (const entry of entries) {
			if (entry.isIntersecting) {
				this.hasEnteredViewport = true;
				animation.animateForward();
				continue;
			}

			if (this.hasEnteredViewport && !triggerOnce) {
				animation.animateBackward();
			}
		}
	}

	private handleAnimationFinish(): void {
		if (this.triggerOnce() && this.hasEnteredViewport) {
			this.disconnectObserver();
		}
	}

	private cleanup(): void {
		this.disconnectObserver();
		this.unsubscribeFinish();
		this.hasEnteredViewport = false;
	}

	private disconnectObserver(): void {
		if (!this.observer) return;

		this.observer.disconnect();
		this.observer = null;
	}

	private unsubscribeFinish(): void {
		if (!this.finishSubscription) return;

		this.finishSubscription.unsubscribe();
		this.finishSubscription = null;
	}
}
