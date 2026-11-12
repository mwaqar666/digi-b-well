import type { OutputEmitterRef } from "@angular/core";

import type { Dictionary } from "@/types";

export type TTimingFunction = "ease-in" | "ease-out" | "ease-in-out";

export interface IAnimationKeyframes {
	in: Dictionary<string, string>[];
	out: Dictionary<string, string>[];
}

export interface IAnimation {
	readonly animationStart: OutputEmitterRef<void>;

	readonly animationFinish: OutputEmitterRef<void>;

	animateForward(): void;

	animateBackward(): void;
}
