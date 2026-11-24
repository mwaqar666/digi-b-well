import { Component } from "@angular/core";

import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { Intro, ProjectPartners } from "@/pages/home/sections";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Header, Intro, ProjectPartners, Footer],
})
export default class Home {
	public readonly participantTypes = ParticipantTypeFeature.state();
}
