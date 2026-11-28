import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { LanguageState } from "@/store/states/language";
import { AnswerOptionActions } from "./answer-option.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { Language } from "@/store/states/language";
import type { Delegate } from "@/types";
import type { AnswerOption, AnswerOptionResponse, AnswerOptionWithOneTranslation } from "./answer-option.models";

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

	@Selector([AnswerOptionFeature.selectors.data])
	public static allAnswerOptions(response: AnswerOptionResponse): AnswerOption[] {
		return response.answerOptions;
	}

	@Selector([AnswerOptionState.allAnswerOptions])
	public static answerOptionWithOneTranslation(answerOptions: AnswerOption[]): Delegate<AnswerOptionWithOneTranslation[], [string]> {
		return (languageCode: string): AnswerOptionWithOneTranslation[] => {
			return answerOptions.map((ao): AnswerOptionWithOneTranslation => {
				const translation = ao.translations.find((t) => t.language_code === languageCode) ?? null;
				if (translation === null) throw new Error(`No translation found for answer option ${ao.ao_id} in language ${languageCode}`);

				return { ao_id: ao.ao_id, value: ao.value, translation };
			});
		};
	}

	@Selector([AnswerOptionState.answerOptionWithOneTranslation, LanguageState.selectedLanguage])
	public static answerOptionWithSelectedLanguageTranslation(answerOptionWithOneTranslation: Delegate<AnswerOptionWithOneTranslation[], [string]>, selectedLanguage: Language): AnswerOptionWithOneTranslation[] {
		return answerOptionWithOneTranslation(selectedLanguage.code);
	}

	@Selector([AnswerOptionState.allAnswerOptions])
	public static answerOptionById(answerOptions: AnswerOption[]): Delegate<AnswerOption, [number]> {
		return (answerOptionId: number): AnswerOption => {
			const answerOption = answerOptions.find((ao) => ao.ao_id === answerOptionId);
			if (answerOption) return answerOption;

			throw new Error(`Answer option not found for id ${answerOptionId}`);
		};
	}

	@Action(AnswerOptionActions.FetchAll, { cancelUncompleted: true })
	public fetchAll(context: StateContext<CachedFeatureModel<AnswerOptionResponse>>): Observable<void> {
		const request$ = this.http.get<AnswerOptionResponse>(environment.api.endpoints.answerOptions);

		return this.fetcher(context, request$);
	}
}
