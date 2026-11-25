import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { AnswerOptionActions } from "./answer-option.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { AnswerOptionResponse } from "./answer-option.models";

export const AnswerOptionFeature = createApiFeatureWithCache<AnswerOptionResponse, CachedFeatureModel<AnswerOptionResponse>, [], typeof AnswerOptionActions.FetchAll>({
	name: "answerOptions",
	initialData: {
		answerOptions: [],
	},
	fetchAction: AnswerOptionActions.FetchAll,
});

@State({
	name: AnswerOptionFeature.token,
	defaults: AnswerOptionFeature.defaults,
})
@Service({ autoProvided: false })
export class AnswerOptionState {
	private readonly http = inject(HttpClient);
	private readonly fetcher = AnswerOptionFeature.fetcher();

	@Action(AnswerOptionActions.FetchAll, { cancelUncompleted: true })
	public fetchAll(context: StateContext<CachedFeatureModel<AnswerOptionResponse>>): Observable<void> {
		const request$ = this.http.get<AnswerOptionResponse>(environment.api.endpoints.answerOptions);

		return this.fetcher(context, request$);
	}
}
