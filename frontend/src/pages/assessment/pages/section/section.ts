import { Component, computed, input } from "@angular/core";
import { select } from "@ngxs/store";

import { LanguageState } from "@/api/store/language";
import { SectionState } from "@/api/store/section";
import { ProgressBar } from "@/pages/assessment/components";

import type { InputSignal, Signal } from "@angular/core";

import type { Language } from "@/api/store/language";
import type { Section, SectionTranslation } from "@/api/store/section";
import type { Delegate, Nullable, Optional } from "@/types";

@Component({
	selector: "app-section",
	templateUrl: "./section.html",
	styleUrl: "./section.scss",
	imports: [ProgressBar],
	host: {
		class: "flex flex-1",
	},
})
export default class SectionComponent {
	public readonly section: InputSignal<string> = input.required<string>();

	public readonly sectionSelector: Signal<Delegate<Section, [string]>> = select(SectionState.section);
	public readonly selectedLanguage: Signal<Nullable<Language>> = select(LanguageState.selectedLanguage);

	public readonly sectionTranslation = computed(() => {
		const sectionCode = this.section();
		const sectionSelector = this.sectionSelector();
		const currentSection = sectionSelector(sectionCode);

		const selectedLanguage = this.selectedLanguage();
		if (!selectedLanguage) throw new Error("Selected language is not set.");

		const sectionTranslation: Optional<SectionTranslation> = currentSection.translations.find((translation) => translation.language_code === selectedLanguage.code);
		if (!sectionTranslation) throw new Error(`Section translation not found for language code "${selectedLanguage.code}".`);

		return sectionTranslation;
	});
}
