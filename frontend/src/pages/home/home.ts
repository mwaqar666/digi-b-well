import { Component } from "@angular/core";
import { dispatch } from "@ngxs/store";

import { Intro, ProjectPartners } from "@/home/components";
import { SetFooterVisibility } from "@/store/states/layout";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

import type { OnInit } from "@angular/core";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Intro, ProjectPartners],
	host: {
		class: "flex flex-1 flex-col overflow-x-hidden",
	},
})
export default class Home implements OnInit {
	public readonly participantTypes = ParticipantTypeFeature.state();

	private readonly setFooterVisibility = dispatch(SetFooterVisibility);

	public ngOnInit(): void {
		this.setFooterVisibility(true);
	}
}
