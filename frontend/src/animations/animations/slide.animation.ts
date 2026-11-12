import { computed, Directive, input } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

import type { InputSignal } from "@angular/core";

export enum SlideDirection {
	SLIDE_VERTICAL = 2,
	SLIDE_HORIZONTAL = 4,
}

@Directive({
	selector: "[appSlideAnimation]",
	exportAs: "slide",
})
export class SlideAnimation extends AbstractAnimation {
	public readonly slideDirection: InputSignal<SlideDirection> = input<SlideDirection>(SlideDirection.SLIDE_HORIZONTAL);
	public readonly slideDistance: InputSignal<string> = input("50%");

	protected override readonly keyframes = computed(() => {
		const direction = this.slideDirection();
		const distance = this.slideDistance();

		const slideAxis = direction === SlideDirection.SLIDE_VERTICAL ? "translateY" : "translateX";

		return {
			in: [{ transform: `${slideAxis}(${distance})` }, { transform: `${slideAxis}(0)` }],
			out: [{ transform: `${slideAxis}(0)` }, { transform: `${slideAxis}(${distance})` }],
		};
	});
}
