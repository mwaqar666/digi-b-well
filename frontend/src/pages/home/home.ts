import { Component } from "@angular/core";

import { Footer, Header } from "@/layout";
import {
	AboutProject,
	AboutToolkit,
	Intro,
	ProjectPartners,
	ResultAndRecommendation,
} from "@/pages/home/sections";

@Component({
	selector: "app-home",
	templateUrl: "./home.html",
	styleUrl: "./home.scss",
	imports: [
		Header,
		Intro,
		AboutToolkit,
		ResultAndRecommendation,
		AboutProject,
		ProjectPartners,
		Footer,
	],
})
export class Home {}
