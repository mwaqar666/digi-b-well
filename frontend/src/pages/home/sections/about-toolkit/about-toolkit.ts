import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "app-about-toolkit",
	templateUrl: "./about-toolkit.html",
	styleUrl: "./about-toolkit.scss",
	imports: [NgOptimizedImage, RouterLink],
})
export class AboutToolkit {}
