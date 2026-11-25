import { Component } from "@angular/core";

import { Intro, ProjectPartners } from "@/pages/home/sections";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Intro, ProjectPartners],
	host: {
		class: "flex flex-1 flex-col overflow-x-hidden",
	},
})
export default class Home {
	public readonly participantTypes = ParticipantTypeFeature.state();
}
