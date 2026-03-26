import { computed, Directive, input, InputSignal } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

export type RevealDirection = "left" | "right" | "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

@Directive({
	selector: "[revealAnimation]",
	exportAs: "reveal",
})
export class RevealAnimation extends AbstractAnimation {
	public readonly revealDirection: InputSignal<RevealDirection> = input<RevealDirection>("right");

	protected override readonly keyframes = computed(() => {
		const dir = this.revealDirection();

		const clipRight = dir === "right" || dir === "top-right" || dir === "bottom-right" ? "100%" : "0";
		const clipLeft = dir === "left" || dir === "top-left" || dir === "bottom-left" ? "100%" : "0";
		const clipBottom = dir === "bottom" || dir === "bottom-left" || dir === "bottom-right" ? "100%" : "0";
		const clipTop = dir === "top" || dir === "top-left" || dir === "top-right" ? "100%" : "0";

		return {
			in: [{ clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }, { clipPath: `inset(0 0 0 0)` }],
			out: [{ clipPath: `inset(0 0 0 0)` }, { clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }],
		};
	});
}
