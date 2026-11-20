import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { createSelectMap, dispatch } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageActions, LanguageSelectors } from "@/api/store";

import type { OnInit } from "@angular/core";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header implements OnInit {
	public readonly languageState = createSelectMap(LanguageSelectors);

	private readonly fetchLanguages = dispatch(LanguageActions.FetchAll);

	public ngOnInit(): void {
		this.fetchLanguages();
	}
}
