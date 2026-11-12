import { computed, Directive, input } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

import type { InputSignal } from "@angular/core";

@Directive({
	selector: "[appScaleAnimation]",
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
