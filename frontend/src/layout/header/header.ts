import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageFeature } from "@/store/states/language";
import { LanguageActions, LanguageState } from "@/store/states/language";

import type { Signal } from "@angular/core";
import type { AsyncReturnType } from "@ngxs/store";

import type { Language } from "@/store/states/language";
import type { Delegate, Nullable } from "@/types";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header {
	public readonly languages = LanguageFeature.state();
	public readonly selectedLanguage: Signal<Nullable<Language>> = select(LanguageState.selectedLanguage);

	public readonly setLanguage: Delegate<AsyncReturnType<void>, [string]> = dispatch(LanguageActions.SetLanguage);
}
