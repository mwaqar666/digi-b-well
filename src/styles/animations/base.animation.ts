import { Directive, ElementRef, inject, Input } from "@angular/core";

type TTimingFunction = "ease-in" | "ease-out" | "ease-in-out";

@Directive()
export abstract class BaseAnimation {
	@Input() public duration = 500;
	@Input() public easing: TTimingFunction = "ease-out";

	protected readonly el: ElementRef = inject(ElementRef);

	public abstract animateForward(): void;

	public abstract animateBackward(): void;

	protected animateElement(keyframes: Partial<CSSStyleDeclaration>[]): void {
		this.el.nativeElement.animate(keyframes, { duration: this.duration, easing: this.easing });
	}

	protected persistAnimationStyle(styles: Partial<CSSStyleDeclaration>): void {
		for (const [styleName, styleValue] of Object.entries(styles)) {
			this.el.nativeElement.style[styleName] = styleValue;
		}
	}
}
