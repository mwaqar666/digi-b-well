import { TitleCasePipe } from "@angular/common";
import { Component, computed, effect, signal } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { AssessmentActions, AssessmentState } from "@/assessment/states/assessment";

import type { OnInit } from "@angular/core";

import type { Nullable } from "@/types";

@Component({
	selector: "app-assessment-result",
	templateUrl: "./assessment-result.html",
	styleUrl: "./assessment-result.scss",
	imports: [TitleCasePipe],
	host: {
		class: "flex flex-1",
	},
})
export default class AssessmentResult implements OnInit {
	private readonly calculateResult = dispatch(AssessmentActions.CalculateResult);

	public readonly assessmentResponse = select(AssessmentState.response);

	// Computed (Used in templates)
	public readonly sectionKeys = computed(() => {
		const response = this.assessmentResponse();
		if (!response) return [];

		return Object.keys(response.sections);
	});

	public readonly selectedSectionKey = signal<Nullable<string>>(null);

	public readonly selectedSectionResults = computed(() => {
		const response = this.assessmentResponse();
		const selectedTab = this.selectedSectionKey();

		if (!response || !selectedTab) return null;

		return response.sections[selectedTab] ?? null;
	});

	public constructor() {
		effect(() => {
			const sectionKeys = this.sectionKeys();
			const firstSectionKey = sectionKeys[0];
			if (!firstSectionKey) return;

			this.selectedSectionKey.set(firstSectionKey);
		});
	}

	public ngOnInit(): void {
		this.calculateResult();
	}

	public selectSectionKey(tab: string): void {
		this.selectedSectionKey.set(tab);
	}
}
