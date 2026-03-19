import { computed, Directive, input, InputSignal } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

type SlideDirection = "slideVertical" | "slideHorizontal";

@Directive({
	selector: "[slideAnimation]",
	exportAs: "slide",
})
export class SlideAnimation extends AbstractAnimation {
	public readonly slideDirection: InputSignal<SlideDirection> = input<SlideDirection>("slideHorizontal");
	public readonly slideDistance: InputSignal<string> = input("50%");

	protected override readonly keyframes = computed(() => {
		const direction = this.slideDirection();
		const distance = this.slideDistance();

		const slideAxis = direction === "slideVertical" ? "translateY" : "translateX";

		return {
			in: [{ transform: `${slideAxis}(${distance})` }, { transform: `${slideAxis}(0)` }],
			out: [{ transform: `${slideAxis}(0)` }, { transform: `${slideAxis}(${distance})` }],
		};
	});
}
