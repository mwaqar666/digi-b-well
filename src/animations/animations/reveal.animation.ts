import { computed, Directive, input, InputSignal } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

type RevealDirection = "left" | "right" | "top" | "bottom";

@Directive({
	selector: "[revealAnimation]",
	exportAs: "reveal",
})
export class RevealAnimation extends AbstractAnimation {
	public readonly revealDirection: InputSignal<RevealDirection> = input<RevealDirection>("left");

	protected override readonly keyframes = computed(() => {
		const clipRight = this.revealDirection() === "left" ? "100%" : "0";
		const clipLeft = this.revealDirection() === "right" ? "100%" : "0";
		const clipBottom = this.revealDirection() === "top" ? "100%" : "0";
		const clipTop = this.revealDirection() === "bottom" ? "100%" : "0";

		return {
			in: [{ clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }, { clipPath: `inset(0 0 0 0)` }],
			out: [{ clipPath: `inset(0 0 0 0)` }, { clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }],
		};
	});
}
