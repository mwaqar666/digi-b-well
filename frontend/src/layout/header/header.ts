import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageActions, LanguageState } from "@/api/store";

import type { OnInit, Signal } from "@angular/core";

import type { Language } from "@/api/models";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header implements OnInit {
	public readonly languages: Signal<Language[]> = select(LanguageState.getLanguages);

	private readonly fetchLanguages = dispatch(LanguageActions.FetchAll);

	public ngOnInit(): void {
		this.fetchLanguages();
	}
}
