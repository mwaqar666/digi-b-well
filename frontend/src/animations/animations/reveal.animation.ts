import { computed, Directive, input } from "@angular/core";

import { AbstractAnimation } from "@/animations/abstract.animation";

import type { InputSignal } from "@angular/core";

export enum RevealDirection {
	LEFT = 2,
	RIGHT = 4,
	TOP = 6,
	BOTTOM = 8,
	TOP_LEFT = 10,
	TOP_RIGHT = 12,
	BOTTOM_LEFT = 14,
	BOTTOM_RIGHT = 16,
}

@Directive({
	selector: "[appRevealAnimation]",
	exportAs: "reveal",
})
export class RevealAnimation extends AbstractAnimation {
	public readonly revealDirection: InputSignal<RevealDirection> = input<RevealDirection>(RevealDirection.RIGHT);

	protected override readonly keyframes = computed(() => {
		const dir = this.revealDirection();

		const clipRight = dir === RevealDirection.RIGHT || dir === RevealDirection.TOP_RIGHT || dir === RevealDirection.BOTTOM_RIGHT ? "100%" : "0";
		const clipLeft = dir === RevealDirection.LEFT || dir === RevealDirection.TOP_LEFT || dir === RevealDirection.BOTTOM_LEFT ? "100%" : "0";
		const clipBottom = dir === RevealDirection.BOTTOM || dir === RevealDirection.BOTTOM_LEFT || dir === RevealDirection.BOTTOM_RIGHT ? "100%" : "0";
		const clipTop = dir === RevealDirection.TOP || dir === RevealDirection.TOP_LEFT || dir === RevealDirection.TOP_RIGHT ? "100%" : "0";

		return {
			in: [{ clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }, { clipPath: `inset(0 0 0 0)` }],
			out: [{ clipPath: `inset(0 0 0 0)` }, { clipPath: `inset(${clipTop} ${clipRight} ${clipBottom} ${clipLeft})` }],
		};
	});
}
