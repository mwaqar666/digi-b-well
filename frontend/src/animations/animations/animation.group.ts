import { Directive, effect, input, output } from "@angular/core";

import type { InputSignal, OutputEmitterRef, OutputRefSubscription } from "@angular/core";

import type { IAnimation, TAnimationDirection } from "@/animations/types";
import type { Nullable, Optional } from "@/types";

@Directive({
	selector: "[appAnimationGroup]",
	exportAs: "group",
})
export class AnimationGroup implements IAnimation {
	public readonly appAnimationGroup: InputSignal<readonly IAnimation[]> = input.required();
	public readonly initialState: InputSignal<TAnimationDirection> = input<TAnimationDirection>("forward");

	public readonly animationStart: OutputEmitterRef<void> = output<void>();
	public readonly animationFinish: OutputEmitterRef<void> = output<void>();

	private readonly pendingAnimations: Set<IAnimation> = new Set<IAnimation>();
	private readonly animationTriggerSubscriptions: OutputRefSubscription[] = [];
	private currentDirection: Nullable<TAnimationDirection> = null;
	private settledDirection: Nullable<TAnimationDirection> = null;

	public constructor() {
		effect((onCleanup) => {
			this.subscribeToAnimationTrigger();

			onCleanup(() => this.removeAnimationTriggerSubscription());
		});
	}

	public animateForward(): void {
		const animations = this.appAnimationGroup();

		this.playAnimationGroup(animations, "forward");
	}

	public animateBackward(): void {
		const animations = this.appAnimationGroup().toReversed();

		this.playAnimationGroup(animations, "backward");
	}

	private playAnimationGroup(animations: readonly IAnimation[], direction: TAnimationDirection): void {
		this.settledDirection ??= this.initialState() === "forward" ? "backward" : "forward";

		if (this.currentDirection === direction) return;

		if (this.pendingAnimations.size === 0) {
			if (this.settledDirection === direction) return;

			this.animationStart.emit();
		}

		if (animations.length === 0) {
			this.settledDirection = direction;
			this.animationFinish.emit();

			return;
		}

		this.currentDirection = direction;

		for (const animation of animations) this.pendingAnimations.add(animation);

		for (const animation of animations) direction === "forward" ? animation.animateForward() : animation.animateBackward();
	}

	private subscribeToAnimationTrigger(): void {
		const animations = this.appAnimationGroup();

		for (const animation of animations) {
			const subscription = animation.animationFinish.subscribe(() => {
				this.pendingAnimations.delete(animation);

				if (this.pendingAnimations.size > 0) return;

				this.settledDirection = this.currentDirection;
				this.currentDirection = null;
				this.animationFinish.emit();
			});

			this.animationTriggerSubscriptions.push(subscription);
		}
	}

	private removeAnimationTriggerSubscription(): void {
		while (this.animationTriggerSubscriptions.length > 0) {
			const subscription: Optional<OutputRefSubscription> = this.animationTriggerSubscriptions.pop();
			if (!subscription) continue;

			subscription.unsubscribe();
		}

		this.pendingAnimations.clear();
		this.currentDirection = null;
		this.settledDirection = null;
	}
}
