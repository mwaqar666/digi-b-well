import { inject } from "@angular/core";

import { AssessmentService } from "../services/assessment.service";
import { ScoringService } from "../services/scoring.service";

import type { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, RedirectFunction, ResolveFn, UrlTree } from "@angular/router";

import type { ISection } from "@/pages/assessment-tool/store";
import type { Nullable, Optional } from "@/types";

export const resetAssessmentResolver: ResolveFn<void> = (): MaybeAsync<void | RedirectCommand> => {
	const [assessmentService, scoringService] = [inject(AssessmentService), inject(ScoringService)];

	assessmentService.resetQuestionAnswers();
	assessmentService.resetParticipantMetadata();
	scoringService.resetScores();
};

export const noSectionRedirect: RedirectFunction = (): MaybeAsync<string | UrlTree> => {
	const assessmentService = inject(AssessmentService);
	const firstSection: Optional<ISection> = assessmentService.getCurrentSections()[0];
	if (!firstSection) throw new Error("No sections found");

	return `/assessment-tool/section/${firstSection.sectionId}`;
};

export const sectionResolver: ResolveFn<ISection> = (route: ActivatedRouteSnapshot): MaybeAsync<ISection | RedirectCommand> => {
	const assessmentService = inject(AssessmentService);
	const sectionId: Nullable<string> = route.paramMap.get("sectionId");

	const section: Optional<ISection> = assessmentService.getCurrentSections().find((section: ISection) => section.sectionId === sectionId);
	if (section) return section;

	const firstSection: Optional<ISection> = assessmentService.getCurrentSections()[0];
	if (!firstSection) throw new Error("No sections found");

	return firstSection;
};

// export const resultResolver: ResolveFn<IResult> = (route: ActivatedRouteSnapshot): MaybeAsync<IResult | RedirectCommand> => {
// 	const resultId: Nullable<string> = route.paramMap.get("resultId");

// 	const result: Optional<IResult> = AssessmentData.find((result: IResult) => result.resultId === resultId);
// 	if (result) return result;

// 	const firstResult: Optional<IResult> = AssessmentData[0];
// 	if (!firstResult) throw new Error("No results found");

// 	return firstResult;
// };
