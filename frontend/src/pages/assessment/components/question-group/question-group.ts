import { Component, computed, input, output, signal } from "@angular/core";
import { select } from "@ngxs/store";

import { QuestionBox } from "@/assessment/components/question-box/question-box";
import { QuestionState } from "@/assessment/states/question";

import type { SectionWithOneTranslation } from "@/assessment/states/section";

@Component({
	selector: "app-question-group",
	templateUrl: "./question-group.html",
	styleUrl: "./question-group.scss",
	imports: [QuestionBox],
})
export class QuestionGroup {
	// Inputs
	public readonly sectionIndex = input.required<number>();
	public readonly section = input.required<SectionWithOneTranslation>();

	// Outputs
	public readonly back = output<void>();
	public readonly continue = output<void>();

	// State
	public readonly questionGroups = select(QuestionState.questionGroupsWithSelectedLanguageTranslation);
	public readonly currentQuestionGroupIndex = signal(0);

	// Computed (Used in templates)
	public readonly sectionTitle = computed(() => {
		return `Section ${(this.sectionIndex() + 1).toString().padStart(2, "0")}: ${this.section().translation.title}`;
	});

	public readonly currentQuestionGroup = computed(() => {
		const questionGroups = this.questionGroups();
		const questionGroup = questionGroups[this.currentQuestionGroupIndex()];

		if (questionGroup) return questionGroup;
		throw new Error(`Question group not found for index ${this.currentQuestionGroupIndex()}`);
	});

	// Methods
	public toPreviousGroup(): void {
		const currentIndex = this.currentQuestionGroupIndex();

		if (currentIndex <= 0) {
			this.back.emit();
			return;
		}

		this.currentQuestionGroupIndex.update((i) => i - 1);
	}

	public toNextGroup(): void {
		const currentIndex = this.currentQuestionGroupIndex();
		const questionGroups = this.questionGroups();

		if (currentIndex >= questionGroups.length - 1) {
			this.continue.emit();
			return;
		}

		this.currentQuestionGroupIndex.update((i) => i + 1);
	}
}
