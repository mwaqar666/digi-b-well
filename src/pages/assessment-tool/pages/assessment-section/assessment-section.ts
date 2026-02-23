import { Component, effect, inject, input, untracked, viewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { MatSliderModule } from "@angular/material/slider";
import { MatStepperModule } from "@angular/material/stepper";
import { Router } from "@angular/router";

import { QuestionTypePipe } from "@/pages/assessment-tool/pipes";
import { AssessmentData } from "@/pages/assessment-tool/store";

import type { InputSignal, Signal } from "@angular/core";
import type { MatStepper } from "@angular/material/stepper";

import type { ISection } from "@/pages/assessment-tool/store";
import type { Nullable } from "@/types";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [MatIconModule, MatStepperModule, MatSliderModule, QuestionTypePipe, FormsModule],
})
export class AssessmentSection {
	public router: Router = inject(Router);

	public section: InputSignal<ISection> = input.required<ISection>();
	public matStepper: Signal<MatStepper> = viewChild.required<MatStepper>("stepper");

	public selectedAnswerIndex = 2;
	public answerOptions: string[] = ["Extremely Disagree", "Disagree", "Neutral", "Agree", "Extremely Agree"];

	public constructor() {
		effect((): void => {
			// Mark as dependency
			this.section();

			untracked((): void => {
				this.matStepper().reset();
			});
		});
	}

	public showNextQuestion(): void {
		const stepper: MatStepper = this.matStepper();

		if (stepper.selectedIndex < stepper.steps.length - 1) {
			stepper.next();
			return;
		}

		this.navigateToNextSection();
	}

	public showPreviousQuestion(): void {
		const stepper: MatStepper = this.matStepper();

		if (stepper.selectedIndex > 0) {
			stepper.previous();
			return;
		}

		this.navigateToPreviousSection();
	}

	public formatSliderLabel(valueIndex: number): string {
		return this.answerOptions[valueIndex] ?? "";
	}

	private navigateToNextSection(): void {
		const nextSectionId: Nullable<string> = this.getNextSectionId();
		const nextNavigationUrl: string[] = nextSectionId ? ["section", nextSectionId] : ["result"];

		// noinspection JSIgnoredPromiseFromCall
		this.router.navigate(["/assessment-tool", ...nextNavigationUrl]);
	}

	private navigateToPreviousSection(): void {
		const previousSectionId: Nullable<string> = this.getPreviousSectionId();
		const previousNavigationUrl: string[] = previousSectionId ? ["section", previousSectionId] : [];

		// noinspection JSIgnoredPromiseFromCall
		this.router.navigate(["/assessment-tool", ...previousNavigationUrl]);
	}

	private getNextSectionId(): Nullable<string> {
		const currentSectionIndex: number = this.getCurrentSection();
		if (currentSectionIndex === -1) return null;

		const nextSection: Nullable<ISection> = AssessmentData[currentSectionIndex + 1] ?? null;
		return nextSection ? nextSection.sectionId : null;
	}

	private getPreviousSectionId(): Nullable<string> {
		const currentSectionIndex: number = this.getCurrentSection();
		if (currentSectionIndex === -1) return null;

		const previousSection: Nullable<ISection> = AssessmentData[currentSectionIndex - 1] ?? null;
		return previousSection ? previousSection.sectionId : null;
	}

	private getCurrentSection(): number {
		const currentSection: ISection = this.section();

		return AssessmentData.findIndex((section: ISection): boolean => section.sectionId === currentSection.sectionId);
	}
}
