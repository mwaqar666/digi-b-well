import { Component } from "@angular/core";
import { select } from "@ngxs/store";

import { ParticipantTypeState } from "@/api/store";
import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { Intro, ProjectPartners } from "@/pages/home/sections";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Header, Intro, ProjectPartners, Footer],
})
export default class Home {
	public readonly participantTypes = select(ParticipantTypeState.slices.data);
}
