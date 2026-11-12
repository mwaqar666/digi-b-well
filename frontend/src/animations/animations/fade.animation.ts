import { computed, Directive, input } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

import type { InputSignal } from "@angular/core";

@Directive({
	selector: "[appFadeAnimation]",
	exportAs: "fade",
})
export class FadeAnimation extends AbstractAnimation {
	public readonly fadeFrom: InputSignal<number> = input<number>(0);
	public readonly fadeTo: InputSignal<number> = input<number>(1);

	protected override readonly keyframes = computed(() => ({
		in: [{ opacity: `${this.fadeFrom()}` }, { opacity: `${this.fadeTo()}` }],
		out: [{ opacity: `${this.fadeTo()}` }, { opacity: `${this.fadeFrom()}` }],
	}));
}
