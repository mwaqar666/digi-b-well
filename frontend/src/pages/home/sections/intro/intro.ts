import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { dispatch, select } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { ParticipantTypeActions, ParticipantTypeState } from "@/api/store";

import type { OnInit, Signal } from "@angular/core";

import type { ParticipantType } from "@/api/models";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [RouterLink, SlideAnimation, FadeAnimation, AnimationGroup, InViewTrigger],
})
export class Intro implements OnInit {
	public readonly participantTypes: Signal<ParticipantType[]> = select(ParticipantTypeState.getParticipantTypes);

	private readonly fetchParticipantTypes = dispatch(ParticipantTypeActions.FetchAll);

	public ngOnInit(): void {
		this.fetchParticipantTypes();
	}
}
