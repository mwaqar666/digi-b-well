import { booleanAttribute, Directive, ElementRef, inject, input, InputSignal, InputSignalWithTransform } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { take } from "rxjs";

import type { OnDestroy, OnInit } from "@angular/core";

import type { IAnimation } from "@/animations/types";

@Directive({
	selector: "[inViewTrigger]",
})
export class InViewTrigger implements OnInit, OnDestroy {
	public readonly inViewTrigger: InputSignal<IAnimation> = input.required();
	public readonly triggerOnce: InputSignalWithTransform<boolean, string> = input<boolean, string>(false, { transform: booleanAttribute });

	private readonly el: ElementRef = inject(ElementRef);

	private observer: IntersectionObserver | null = null;
	private isAnimating = false;

	public ngOnInit(): void {
		this.createIntersectionObserver();
	}

	public ngOnDestroy(): void {
		this.removeIntersectionObserver();
	}

	private createIntersectionObserver(): void {
		const observerOptions: IntersectionObserverInit = { threshold: 0.25 };

		this.observer = new IntersectionObserver((entries) => entries.forEach((entry) => this.animateEachEntry(entry)), observerOptions);

		this.observer.observe(this.el.nativeElement);
	}

	private animateEachEntry(entry: IntersectionObserverEntry): void {
		if (this.isAnimating) return;

		const animation = this.inViewTrigger();
		const direction = entry.isIntersecting ? "forward" : "backward";

		this.isAnimating = true;

		this.handleOnEachAnimationFinish(animation);

		animation.animate(direction);
	}

	private handleOnEachAnimationFinish(animation: IAnimation): void {
		outputToObservable(animation.onAnimationFinish)
			.pipe(take(1))
			.subscribe(() => {
				if (this.triggerOnce()) this.removeIntersectionObserver();

				this.isAnimating = false;
			});
	}

	private removeIntersectionObserver(): void {
		if (!this.observer) return;

		this.observer.disconnect();

		this.observer = null;
	}
}
