import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { QuestionActions } from "./question.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { QuestionResponse } from "./question.models";

export const QuestionFeature = createApiFeatureWithCache<QuestionResponse, CachedFeatureModel<QuestionResponse>, [string, string], typeof QuestionActions.FetchAll>({
	name: "questions",
	initialData: {
		questionGroups: [],
	},
	fetchAction: QuestionActions.FetchAll,
});

@State({
	name: QuestionFeature.token,
	defaults: QuestionFeature.defaults,
})
@Service({ autoProvided: false })
export class QuestionState {
	private readonly http = inject(HttpClient);
	private readonly fetch = QuestionFeature.fetcher();

	@Action(QuestionActions.FetchAll)
	public fetchQuestions(context: StateContext<CachedFeatureModel<QuestionResponse>>, action: InstanceType<typeof QuestionActions.FetchAll>): Observable<void> {
		const { participantType, section } = action;
		const url = environment.api.endpoints.questions.replace("{participantType}", participantType).replace("{section}", section);
		const request$ = this.http.get<QuestionResponse>(url);

		return this.fetch(context, request$, [participantType, section]);
	}
}
