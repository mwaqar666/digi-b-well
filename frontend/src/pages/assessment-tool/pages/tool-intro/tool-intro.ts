import { Component, computed, inject, signal } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { Router } from "@angular/router";

import { AssessmentService } from "@/pages/assessment-tool/services";
import { AssessmentLanguage, ParticipantType } from "@/pages/assessment-tool/store";

@Component({
	selector: "app-tool-intro",
	templateUrl: "./tool-intro.html",
	styleUrl: "./tool-intro.scss",
	imports: [MatIconModule],
})
export class ToolIntro {
	private readonly router: Router = inject(Router);
	private readonly assessmentService: AssessmentService = inject(AssessmentService);

	public readonly participantTypeLabel = computed<string>(() => {
		return this.assessmentService.getParticipantType() === ParticipantType.Employee ? "Employee" : "Manager";
	});

	public readonly selectedLanguage = signal(this.assessmentService.getLanguage());

	public readonly languageOptions = [
		{ value: AssessmentLanguage.English, label: "English (en)" },
		{ value: AssessmentLanguage.Croatian, label: "Hrvatski (hr)" },
		{ value: AssessmentLanguage.Slovenian, label: "Slovenščina (sl)" },
		{ value: AssessmentLanguage.Slovakian, label: "Slovenčina (sk)" },
		{ value: AssessmentLanguage.Polish, label: "Polski (pl)" },
		{ value: AssessmentLanguage.German, label: "Deutsch (de)" },
	] as const;

	public startAssessment(): void {
		this.assessmentService.setParticipantName("");
		this.assessmentService.setLanguage(this.selectedLanguage());
		void this.router.navigate(["/assessment-tool/section"]);
	}
}
