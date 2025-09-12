import { Directive } from "@angular/core";

import { BaseAnimation } from "@/styles/animations/base.animation";

@Directive({
	selector: "[appFadeAnimation]",
	exportAs: "fade",
})
export class FadeAnimation extends BaseAnimation {
	public readonly fadeIn: Partial<CSSStyleDeclaration>[] = [{ opacity: "0" }, { opacity: "1" }];
	public readonly fadeOut: Partial<CSSStyleDeclaration>[] = [{ opacity: "1" }, { opacity: "0" }];

	public override animateForward(): void {
		this.animateElement(this.fadeIn);

		this.persistAnimationStyle(this.fadeIn.at(-1)!);
	}

	public override animateBackward(): void {
		this.animateElement(this.fadeOut);

		this.persistAnimationStyle(this.fadeOut.at(-1)!);
	}
}
