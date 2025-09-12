import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";

@Component({
	selector: "app-result-and-recommendation",
	templateUrl: "./result-and-recommendation.html",
	styleUrl: "./result-and-recommendation.scss",
	imports: [NgOptimizedImage, MatIconModule],
})
export class ResultAndRecommendation {}
