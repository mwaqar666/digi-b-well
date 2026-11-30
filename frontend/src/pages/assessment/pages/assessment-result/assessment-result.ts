import { Component } from "@angular/core";
import { dispatch } from "@ngxs/store";

import { AssessmentActions } from "@/assessment/states/assessment";

import type { OnInit } from "@angular/core";

@Component({
	selector: "app-assessment-result",
	templateUrl: "./assessment-result.html",
	styleUrl: "./assessment-result.scss",
})
export default class AssessmentResult implements OnInit {
	private readonly calculateResult = dispatch(AssessmentActions.CalculateResult);

	public ngOnInit(): void {
		this.calculateResult();
	}
}
