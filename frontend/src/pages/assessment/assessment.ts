import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

@Component({
	selector: "app-assessment",
	imports: [RouterOutlet],
	templateUrl: "./assessment.html",
	styleUrl: "./assessment.scss",
	host: {
		class: "flex flex-1 flex-col overflow-x-hidden",
	},
})
export default class Assessment {}
