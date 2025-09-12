import { Directive, ElementRef, inject, Input } from "@angular/core";

import type { OnDestroy, OnInit } from "@angular/core";

import type { BaseAnimation } from "@/styles/animations/base.animation";

@Directive({
	selector: "[appScroll]",
})
export class ScrollTrigger implements OnInit, OnDestroy {
	@Input({ required: true }) public appScroll: BaseAnimation[] = [];

	private readonly el: ElementRef = inject(ElementRef);

	private observer: IntersectionObserver | null = null;

	public ngOnInit(): void {
		this.createIntersectionObserver();
	}

	public ngOnDestroy(): void {
		if (!this.observer) return;

		this.observer.disconnect();

		this.observer = null;
	}

	private createIntersectionObserver(): void {
		this.observer = new IntersectionObserver(
			(entries: IntersectionObserverEntry[]): void => {
				entries.forEach((entry: IntersectionObserverEntry): void => {
					if (entry.isIntersecting) {
						if (this.appScroll)
							this.appScroll.forEach((x: BaseAnimation): void => x.animateForward());
					} else {
						if (this.appScroll)
							this.appScroll.forEach((x: BaseAnimation): void => x.animateBackward());
					}
				});
			},
			{ threshold: 0.25 }, // Trigger when 25% of the element is visible
		);

		this.observer.observe(this.el.nativeElement);
	}
}
