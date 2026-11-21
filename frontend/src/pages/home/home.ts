import { Component } from "@angular/core";
import { select } from "@ngxs/store";

import { ParticipantTypeState } from "@/api/store";
import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { Intro, ProjectPartners } from "@/pages/home/sections";

import type { Signal } from "@angular/core";

import type { ParticipantType } from "@/api/models";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [Header, Intro, ProjectPartners, Footer],
})
export default class Home {
	public readonly participantTypes: Signal<ParticipantType[]> = select(ParticipantTypeState.slices.data);
}
