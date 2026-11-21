import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
	selector: "app-about-tool",
	templateUrl: "./about-assessment.html",
	styleUrl: "./about-assessment.scss",
	imports: [MatIconModule, RouterLink],
})
export default class AboutAssessment {}
