import { inject } from "@angular/core";
import { RedirectCommand, Router } from "@angular/router";
import { dispatch } from "@ngxs/store";

import { QuestionActions } from "./store/question";
import { SectionActions } from "./store/section";

import type { ActivatedRouteSnapshot, MaybeAsync, ResolveFn } from "@angular/router";
import type { AsyncReturnType } from "@ngxs/store";

export const sectionsResolver: ResolveFn<AsyncReturnType<void>> = (route: ActivatedRouteSnapshot): MaybeAsync<AsyncReturnType<void> | RedirectCommand> => {
	const router = inject(Router);
	const fetchSections = dispatch(SectionActions.FetchAll);

	const participantType = route.paramMap.get("participantType");
	if (!participantType) return new RedirectCommand(router.parseUrl("/"));

	return fetchSections(participantType);
};

export const questionsResolver: ResolveFn<AsyncReturnType<void>> = (route: ActivatedRouteSnapshot): MaybeAsync<AsyncReturnType<void> | RedirectCommand> => {
	const router = inject(Router);
	const fetchQuestions = dispatch(QuestionActions.FetchAll);

	const participantType = route.paramMap.get("participantType");
	const section = route.paramMap.get("section");
	if (!participantType || !section) return new RedirectCommand(router.parseUrl("/"));

	return fetchQuestions(participantType, section);
};
