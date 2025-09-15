import { Component, effect, inject, input, untracked, viewChild } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { MatStepperModule } from "@angular/material/stepper";
import { DomSanitizer } from "@angular/platform-browser";
import { Router } from "@angular/router";

import { AssessmentData } from "@/pages/assessment-tool/store";

import type { InputSignal, Signal } from "@angular/core";
import type { MatStepper } from "@angular/material/stepper";

import type { ISection } from "@/pages/assessment-tool/store";
import type { Nullable } from "@/types";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [MatIconModule, MatStepperModule],
})
export class AssessmentSection {
	public router: Router = inject(Router);
	public domSanitizer: DomSanitizer = inject(DomSanitizer);

	public section: InputSignal<ISection> = input.required<ISection>();
	public matStepper: Signal<MatStepper> = viewChild.required<MatStepper>("stepper");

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
		this.matStepper().previous();
	}

	private navigateToNextSection(): void {
		const nextSectionId: Nullable<string> = this.getNextSectionId();
		const nextNavigationUrl: string[] = nextSectionId ? ["section", nextSectionId] : ["result"];

		// noinspection JSIgnoredPromiseFromCall
		this.router.navigate(["/assessment-tool", ...nextNavigationUrl]);
	}

	private getNextSectionId(): Nullable<string> {
		const currentSection: ISection = this.section();

		const currentSectionIndex: number = AssessmentData.findIndex((section: ISection): boolean => section.sectionId === currentSection.sectionId);
		if (currentSectionIndex === -1) return null;

		const nextSection: Nullable<ISection> = AssessmentData[currentSectionIndex + 1] ?? null;
		return nextSection ? nextSection.sectionId : null;
	}
}
