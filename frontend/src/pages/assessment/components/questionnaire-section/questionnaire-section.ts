import { Component, computed, inject, input, output, signal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { select } from "@ngxs/store";

import { AssessmentState } from "@/assessment/states/assessment";
import { QuestionFeature } from "@/assessment/states/question";
import { SectionState } from "@/assessment/states/section";
import { AnswerOptionFeature } from "@/store/states/answer-option";
import { ProgressBar } from "../progress-bar/progress-bar";
import { QuestionGroup } from "../question-group/question-group";
import { SectionIntro } from "../section-intro/section-intro";

import type { ParticipantType } from "@/store/states/participant-type";

enum SectionStage {
	Introduction = 2,
	Questions = 4,
}

@Component({
	selector: "app-questionnaire-section",
	templateUrl: "./questionnaire-section.html",
	styleUrl: "./questionnaire-section.scss",
	imports: [SectionIntro, QuestionGroup, ProgressBar],
})
export class QuestionnaireSection {
	// Inputs
	public readonly participantType = input.required<ParticipantType>();

	// Outputs
	public readonly back = output<void>();

	// States
	public readonly answerOptionState = AnswerOptionFeature.state();
	public readonly questionState = QuestionFeature.state(() => [this.participantType().code, this.currentSection().code]);

	public readonly sectionStageEnum = SectionStage;
	public readonly sectionStage = signal(SectionStage.Introduction);
	public readonly currentSectionIndex = signal(0);

	// Selectors
	public readonly assessmentProgress = select(AssessmentState.assessmentProgress);
	public readonly sectionsWithSelectedLanguageTranslationSelector = select(SectionState.sectionsWithSelectedLanguageTranslation);

	// Computed (Used in templates)
	public readonly currentSection = computed(() => {
		const sections = this.sectionsWithSelectedLanguageTranslationSelector();
		const section = sections[this.currentSectionIndex()];

		if (section) return section;
		throw new Error(`Section not found for index ${this.currentSectionIndex()}`);
	});

	// Injected services
	private readonly router = inject(Router);
	private readonly activatedRoute = inject(ActivatedRoute);

	// Methods
	public toQuestions(): void {
		this.sectionStage.set(SectionStage.Questions);
	}

	public toSectionIntro(): void {
		this.sectionStage.set(SectionStage.Introduction);
	}

	public toPreviousSection(): void {
		const currentIndex = this.currentSectionIndex();

		if (currentIndex > 0) {
			this.currentSectionIndex.update((i) => i - 1);
			this.sectionStage.set(SectionStage.Introduction);
		} else {
			this.back.emit();
		}
	}

	public toNextSection(): void {
		const currentIndex = this.currentSectionIndex();
		const sections = this.sectionsWithSelectedLanguageTranslationSelector();

		if (currentIndex < sections.length - 1) {
			this.sectionStage.set(SectionStage.Introduction);
			this.currentSectionIndex.update((i) => i + 1);
		} else {
			this.router.navigate(["result"], { relativeTo: this.activatedRoute });
		}
	}
}
