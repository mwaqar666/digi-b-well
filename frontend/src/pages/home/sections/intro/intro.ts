import { NgOptimizedImage } from "@angular/common";
import { Component, inject } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { Router } from "@angular/router";

import { AssessmentService } from "@/pages/assessment-tool/services";
import { ParticipantType } from "@/pages/assessment-tool/store";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
	imports: [NgOptimizedImage, MatIconModule],
})
export class Intro {
	public readonly ParticipantType = ParticipantType;
	private readonly router: Router = inject(Router);
	private readonly assessmentService: AssessmentService = inject(AssessmentService);

	public startAssessment(participantType: ParticipantType): void {
		this.assessmentService.setParticipantType(participantType);
		void this.router.navigate(["/assessment-tool"]);
	}
}
