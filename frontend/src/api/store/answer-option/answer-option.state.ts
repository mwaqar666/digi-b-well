import { inject, Service } from "@angular/core";
import { Action, createPropertySelectors, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, fetchWithCache } from "@/api/cache";
import { ApiService } from "@/api/services";
import { AnswerOptionActions } from "./answer-option.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { AnswerOption } from "@/api/models";
import type { Nullable } from "@/types";

const AnswerOptionToken = new StateToken<CachedStateModel<AnswerOption[]>>("AnswerOptionToken");

@State({
	name: AnswerOptionToken,
	defaults: createCachedDefaults<AnswerOption[]>([]),
})
@Service({ autoProvided: false })
export class AnswerOptionState {
	public static slices = createPropertySelectors(AnswerOptionToken);

	private readonly apiService: ApiService = inject(ApiService);

	@Action(AnswerOptionActions.FetchAll, { cancelUncompleted: true })
	public fetchAnswerOptions(context: StateContext<CachedStateModel<AnswerOption[]>>): Observable<Nullable<AnswerOption[]>> {
		const request$ = this.apiService.fetchAnswerOptions();

		return fetchWithCache(context, request$);
	}
}
