import { Component } from "@angular/core";

import { ParticipantTypeFeature } from "@/api/store/participant-type";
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
	public readonly participantTypes = ParticipantTypeFeature.state();
}
