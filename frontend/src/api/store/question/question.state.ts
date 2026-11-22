import { inject, Service } from "@angular/core";
import { Action, createPropertySelectors, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, fetchWithCache } from "@/api/cache";
import { ApiService } from "@/api/services";
import { QuestionActions } from "./question.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { QuestionGroup } from "@/api/models";
import type { Nullable } from "@/types";

const QuestionToken = new StateToken<CachedStateModel<QuestionGroup[]>>("QuestionToken");

@State({
	name: QuestionToken,
	defaults: createCachedDefaults<QuestionGroup[]>([]),
})
@Service({ autoProvided: false })
export class QuestionState {
	public static slices = createPropertySelectors(QuestionToken);

	private readonly apiService: ApiService = inject(ApiService);

	@Action(QuestionActions.FetchAll)
	public fetchQuestions(context: StateContext<CachedStateModel<QuestionGroup[]>>, action: InstanceType<typeof QuestionActions.FetchAll>): Observable<Nullable<QuestionGroup[]>> {
		const request$ = this.apiService.fetchQuestions(action.participantType, action.section);

		return fetchWithCache(context, request$);
	}
}
