import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "app-assessment-recommendation",
	templateUrl: "./assessment-recommendation.html",
	styleUrl: "./assessment-recommendation.scss",
	imports: [NgOptimizedImage, RouterLink],
})
export default class AssessmentRecommendation {}
