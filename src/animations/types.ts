import type { Dictionary } from "@/types";
import type { OutputEmitterRef } from "@angular/core";

export type TAnimationDirection = "forward" | "backward";

export type TTimingFunction = "ease-in" | "ease-out" | "ease-in-out";

export interface IAnimationKeyframes {
	in: Dictionary<string, string>[];
	out: Dictionary<string, string>[];
}

export interface IAnimation {
	readonly onAnimationStart: OutputEmitterRef<void>;
	readonly onAnimationFinish: OutputEmitterRef<void>;
	animate(direction: TAnimationDirection): void;
}
