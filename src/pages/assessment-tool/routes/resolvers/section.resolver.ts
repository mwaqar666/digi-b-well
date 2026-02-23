import { inject } from "@angular/core";
import { RedirectCommand, Router } from "@angular/router";

import { AssessmentData } from "@/pages/assessment-tool/store";

import type { ActivatedRouteSnapshot, ResolveFn } from "@angular/router";

import type { ISection } from "@/pages/assessment-tool/store";
import type { Nullable } from "@/types";

export const sectionResolver: ResolveFn<ISection> = (route: ActivatedRouteSnapshot): RedirectCommand | ISection => {
	const router: Router = inject(Router);
	const sectionId: Nullable<string> = route.params["sectionId"] ?? AssessmentData[0]?.sectionId ?? null;

	if (!sectionId) return new RedirectCommand(router.createUrlTree(["/assessment-tool"]));

	const section: Nullable<ISection> = AssessmentData.find((section: ISection): boolean => section.sectionId === sectionId) ?? null;
	return section ?? new RedirectCommand(router.createUrlTree(["/assessment-tool"]));
};
