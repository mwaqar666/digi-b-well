import { Directive, Input } from "@angular/core";

import { BaseAnimation } from "@/styles/animations/base.animation";

import type { OnInit } from "@angular/core";

type TDirection = keyof Pick<
	SlideAnimation,
	"slideTop" | "slideBottom" | "slideLeft" | "slideRight"
>;

interface SlideDirectionKeyframes {
	in: Partial<CSSStyleDeclaration>[];
	out: Partial<CSSStyleDeclaration>[];
}

@Directive({
	selector: "[appSlideAnimation]",
	exportAs: "slide",
})
export class SlideAnimation extends BaseAnimation implements OnInit {
	@Input() public appSlideAnimation: TDirection = "slideRight";
	@Input() public appSlideDistance = "50%";

	public readonly slideTop: SlideDirectionKeyframes = {
		in: [
			{ transform: "translateY(var(--slide-distance, 50%))" },
			{ transform: "translateY(0)" },
		],
		out: [
			{ transform: "translateY(0)" },
			{ transform: "translateY(var(--slide-distance, 50%))" },
		],
	};

	public readonly slideBottom: SlideDirectionKeyframes = {
		in: [
			{ transform: "translateY(calc(var(--slide-distance, 50%) * -1))" },
			{ transform: "translateY(0)" },
		],
		out: [
			{ transform: "translateY(0)" },
			{ transform: "translateY(calc(var(--slide-distance, 50%) * -1))" },
		],
	};

	public readonly slideLeft: SlideDirectionKeyframes = {
		in: [
			{ transform: "translateX(var(--slide-distance, 50%))" },
			{ transform: "translateX(0)" },
		],
		out: [
			{ transform: "translateX(0)" },
			{ transform: "translateX(var(--slide-distance, 50%))" },
		],
	};

	public readonly slideRight: SlideDirectionKeyframes = {
		in: [
			{ transform: "translateX(calc(var(--slide-distance, 50%) * -1))" },
			{ transform: "translateX(0)" },
		],
		out: [
			{ transform: "translateX(0)" },
			{ transform: "translateX(calc(var(--slide-distance, 50%) * -1))" },
		],
	};

	public ngOnInit(): void {
		this.el.nativeElement.style.setProperty("--slide-distance", this.appSlideDistance);
	}

	public override animateForward() {
		const keyFrames: Partial<CSSStyleDeclaration>[] = this[this.appSlideAnimation].in;

		this.animateElement(keyFrames);

		this.persistAnimationStyle(keyFrames.at(-1)!);
	}

	public override animateBackward() {
		const keyFrames: Partial<CSSStyleDeclaration>[] = this[this.appSlideAnimation].out;

		this.animateElement(keyFrames);

		this.persistAnimationStyle(keyFrames.at(-1)!);
	}
}
