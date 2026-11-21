import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";

import type { ParticipantType } from "@/api/models";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [RouterLink, SlideAnimation, FadeAnimation, AnimationGroup, InViewTrigger],
})
export class Intro {
	public readonly participantTypes = input.required<ParticipantType[]>();
}
