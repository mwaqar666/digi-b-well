import { Component, computed, input } from "@angular/core";
import { select } from "@ngxs/store";

import { QuestionFeature } from "@/assessment/states/question";
import { SectionFeature, SectionState } from "@/assessment/states/section";
import { ParticipantTypeFeature } from "@/store/states/participant-type";
import { ProgressBar, SectionIntro } from "./components";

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

	public readonly participantTypes = ParticipantTypeFeature.state();
	public readonly sections = SectionFeature.state(() => [this.participantType()]);
	public readonly questionGroups = QuestionFeature.state(() => [this.participantType(), this.section()]);

	public readonly selectSectionByCode = select(SectionState.sectionByCode);
	public readonly selectTranslationBySelectedLanguage = select(SectionState.translationBySelectedLanguage);

	public readonly sectionTranslation = computed(() => {
		const bySelectedLanguage = this.selectTranslationBySelectedLanguage();

		return bySelectedLanguage(this.section());
	});
}
