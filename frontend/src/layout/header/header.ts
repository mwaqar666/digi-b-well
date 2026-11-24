import { NgOptimizedImage } from "@angular/common";
import { Component, computed } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageFeature } from "@/api/store/language";
import { LanguageActions, LanguageState } from "@/api/store/language";

import type { Signal } from "@angular/core";
import type { AsyncReturnType } from "@ngxs/store";

import type { Language } from "@/api/store/language";
import type { Delegate, Nullable } from "@/types";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header {
	public readonly languages = LanguageFeature.state().data;
	public readonly selectedLanguage: Signal<Nullable<Language>> = select(LanguageState.selectedLanguage);

	public readonly setLanguage: Delegate<AsyncReturnType<void>, [string]> = dispatch(LanguageActions.SetLanguage);

	public readonly selectedLanguageCode: Signal<string> = computed(() => {
		const selectedLanguage = this.selectedLanguage();
		return selectedLanguage ? selectedLanguage.code : "";
	});
}
