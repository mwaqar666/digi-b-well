import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header {}
