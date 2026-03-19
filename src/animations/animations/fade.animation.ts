import { computed, Directive, input, InputSignal } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

@Directive({
	selector: "[fadeAnimation]",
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
