import { Component, input } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { MatIconModule } from "@angular/material/icon";
import { MatSliderModule } from "@angular/material/slider";

import { AnswerOption, QuestionType } from "@/pages/assessment-tool/store";

import type { InputSignal } from "@angular/core";

import { AnimationGroup, AnimationSequence, RevealAnimation, ScaleAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";
import type { ISection } from "@/pages/assessment-tool/store";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [MatIconModule, FormsModule, MatSliderModule, AnimationGroup, AnimationSequence, RevealAnimation, ScaleAnimation, SlideAnimation, InViewTrigger],
})
export class AssessmentSection {
	public readonly questionType: typeof QuestionType = QuestionType;
	public readonly answerOption: typeof AnswerOption = AnswerOption;

	public readonly section: InputSignal<ISection> = input.required<ISection>();
	public readonly answerOptions: string[] = ["Extremely Disagree", "Disagree", "Neutral", "Agree", "Extremely Agree"];

	public showNextQuestion(): void {
		// this.navigateToNextSection();
	}

	public showPreviousQuestion(): void {
		// this.navigateToPreviousSection();
	}
}
