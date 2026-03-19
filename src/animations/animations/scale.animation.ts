import { computed, Directive, input, InputSignal } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

@Directive({
	selector: "[scaleAnimation]",
	exportAs: "scale",
})
export class ScaleAnimation extends AbstractAnimation {
	public readonly scaleFrom: InputSignal<number> = input<number>(2);
	public readonly scaleTo: InputSignal<number> = input<number>(1);

	protected override readonly keyframes = computed(() => ({
		in: [{ transform: `scale(${this.scaleFrom()})` }, { transform: `scale(${this.scaleTo()})` }],
		out: [{ transform: `scale(${this.scaleTo()})` }, { transform: `scale(${this.scaleFrom()})` }],
	}));
}
