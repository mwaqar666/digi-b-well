import { Component, computed, input } from "@angular/core";
import { select } from "@ngxs/store";

import { ProgressBar, SectionIntro } from "@/pages/assessment/components";
import { SectionFeature } from "@/pages/assessment/states/section";
import { LanguageState } from "@/store/states/language";
import { ParticipantTypeFeature } from "@/store/states/participant-type";

@Component({
	selector: "app-section",
	templateUrl: "./section.html",
	styleUrl: "./section.scss",
	imports: [SectionIntro, ProgressBar],
	host: {
		class: "flex flex-1",
	},
})
export default class SectionComponent {
	public readonly section = input.required<string>();
	public readonly participantType = input.required<string>();

	public readonly sections = SectionFeature.state(() => [this.participantType()]);
	public readonly participantTypes = ParticipantTypeFeature.state();

	public readonly selectedLanguage = select(LanguageState.selectedLanguage);

	public readonly sectionTranslation = computed(() => {
		const section = this.section();
		const sections = this.sections.data();

		const selectedLanguage = this.selectedLanguage();

		const selectedSection = sections.sections.find((s) => s.code === section);
		if (!selectedSection) throw new Error(`Section with code "${section}" not found.`);

		const sectionTranslation = selectedSection.translations.find((t) => t.language_code === selectedLanguage.code);
		if (!sectionTranslation) throw new Error(`Section translation not found for language code "${selectedLanguage.code}".`);

		return sectionTranslation;
	});
}
