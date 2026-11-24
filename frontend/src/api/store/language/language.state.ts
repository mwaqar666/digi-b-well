import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";
import { of, switchMap } from "rxjs";

import { createCachedFeature } from "@/api/operators";
import { LanguageActions } from "./language.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Nullable } from "@/types";
import type { Language, LanguageResponse, LanguageStateModel } from "./language.models";

export const LanguageFeature = createCachedFeature<LanguageResponse, LanguageStateModel, [], typeof LanguageActions.FetchAll>({
	name: "languages",
	initialData: {
		languages: [],
	},
	fetchAction: LanguageActions.FetchAll,
});

@State({
	name: LanguageFeature.token,
	defaults: {
		...LanguageFeature.defaults,
		selectedLanguage: null,
	},
})
@Service({ autoProvided: false })
export class LanguageState {
	private readonly http = inject(HttpClient);
	private readonly fetch = LanguageFeature.fetcher();

	@Selector([LanguageFeature.token])
	public static selectedLanguage(state: LanguageStateModel): Nullable<Language> {
		const languageCode = state.selectedLanguage;

		return state.data.languages.find((language) => language.code === languageCode) ?? null;
	}

	@Action(LanguageActions.SetLanguage)
	public setLanguage(context: StateContext<LanguageStateModel>, action: InstanceType<typeof LanguageActions.SetLanguage>): void {
		context.patchState({
			selectedLanguage: action.languageCode,
		});
	}

	@Action(LanguageActions.FetchAll, { cancelUncompleted: true })
	public fetchLanguages(context: StateContext<LanguageStateModel>): Observable<void> {
		const request$ = this.http.get<LanguageResponse>("/api/language");

		return this.fetch(context, request$).pipe(
			switchMap(() => {
				const state = context.getState();
				if (state.selectedLanguage) return of(void 0);

				const firstLanguage = state.data.languages.at(0);
				if (!firstLanguage) return of(void 0);

				return context.dispatch(new LanguageActions.SetLanguage(firstLanguage.code));
			}),
		);
	}
}
