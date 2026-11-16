import type { InputSignal, OutputEmitterRef } from "@angular/core";

import type { Dictionary } from "@/types";

export type TTimingFunction = "ease-in" | "ease-out" | "ease-in-out";

export type TAnimationKeyframes = Dictionary<string, string>[];

export type TAnimationDirection = "forward" | "backward";

export interface IAnimation {
	readonly initialState: InputSignal<TAnimationDirection>;

	readonly animationStart: OutputEmitterRef<void>;

	readonly animationFinish: OutputEmitterRef<void>;

	animateForward(): void;

	animateBackward(): void;
}
