import { AsyncPipe } from "@angular/common";
import { Component, effect, inject } from "@angular/core";
import { RouterLink } from "@angular/router";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { ParticipantTypeService } from "@/api/services";

import type { Observable } from "rxjs";

import type { ParticipantType } from "@/api/models";
import type { Nullable } from "@/types";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [RouterLink, AsyncPipe, SlideAnimation, FadeAnimation, AnimationGroup, InViewTrigger],
})
export class Intro {
	public participantTypes$: Nullable<Observable<ParticipantType[]>> = null;

	private readonly participantTypeService: ParticipantTypeService = inject(ParticipantTypeService);

	public constructor() {
		effect(() => {
			this.fetchParticipantTypes();
		});
	}

	private fetchParticipantTypes(): void {
		this.participantTypes$ = this.participantTypeService.fetchParticipantTypes();
	}
}
