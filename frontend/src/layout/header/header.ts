import { AsyncPipe, NgOptimizedImage } from "@angular/common";
import { Component, effect, inject } from "@angular/core";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import { LanguageService } from "@/api/services";

import type { Observable } from "rxjs";

import type { Language } from "@/api/models";
import type { Nullable } from "@/types";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [NgOptimizedImage, AsyncPipe, FadeAnimation, SlideAnimation, AnimationGroup, InViewTrigger],
})
export class Header {
	public languages$: Nullable<Observable<Language[]>> = null;

	private readonly languageService: LanguageService = inject(LanguageService);

	public constructor() {
		effect(() => {
			this.fetchLanguages();
		});
	}

	private fetchLanguages(): void {
		this.languages$ = this.languageService.fetchLanguages();
	}
}
