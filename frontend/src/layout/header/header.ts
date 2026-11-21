import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { select } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageState } from "@/api/store";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header {
	public readonly languages = select(LanguageState.slices.data);
}
