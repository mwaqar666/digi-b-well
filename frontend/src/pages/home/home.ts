import { Component } from "@angular/core";
import { select } from "@ngxs/store";

import { ParticipantTypeState } from "@/api/store";
import { Footer, Header } from "@/layout";
import { Intro, ProjectPartners } from "@/pages/home/sections";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Header, Intro, ProjectPartners, Footer],
})
export class Home {
	public readonly participantTypes = select(ParticipantTypeState.slices.data);
}
