import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { createSelectMap, dispatch } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { ParticipantTypeActions, ParticipantTypeSelectors } from "@/api/store";

import type { OnInit } from "@angular/core";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [RouterLink, SlideAnimation, FadeAnimation, AnimationGroup, InViewTrigger],
})
export class Intro implements OnInit {
	public readonly participantTypeState = createSelectMap(ParticipantTypeSelectors);

	private readonly fetchParticipantTypes = dispatch(ParticipantTypeActions.FetchAll);

	public ngOnInit(): void {
		this.fetchParticipantTypes();
	}
}
