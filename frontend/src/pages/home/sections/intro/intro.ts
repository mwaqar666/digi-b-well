import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";

import { AssessmentService } from "@/pages/assessment-tool/services";
import { ParticipantType } from "@/pages/assessment-tool/store";

@Component({
	selector: "app-intro",
	templateUrl: "./intro.html",
	styleUrl: "./intro.scss",
})
export class Intro {
	public readonly participantType = ParticipantType;
	private readonly router: Router = inject(Router);
	private readonly assessmentService: AssessmentService = inject(AssessmentService);

	public startAssessment(participantType: ParticipantType): void {
		this.assessmentService.setParticipantType(participantType);
		void this.router.navigate(["/assessment-tool"]);
	}
}
