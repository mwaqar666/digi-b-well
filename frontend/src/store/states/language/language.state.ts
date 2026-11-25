import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";
import { of, switchMap, tap } from "rxjs";

import { createApiFeatureWithCache } from "@/api/operators";
import { CacheService } from "@/cache/service";
import { environment } from "@/environment";
import { LanguageActions } from "./language.actions";

import type { NgxsOnInit, StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Language, LanguageResponse, LanguageStateModel } from "./language.models";

export const LanguageFeature = createApiFeatureWithCache<LanguageResponse, LanguageStateModel, [], typeof LanguageActions.FetchAll>({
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
		selectedLanguage: {
			code: "",
			name: "Select a language",
		},
	},
})
@Service({ autoProvided: false })
export class LanguageState implements NgxsOnInit {
	private readonly http = inject(HttpClient);
	private readonly cacheService = inject(CacheService);
	private readonly fetch = LanguageFeature.fetcher();

	public ngxsOnInit(context: StateContext<LanguageStateModel>): void {
		context.dispatch(new LanguageActions.GetLanguage());
	}

	@Selector([LanguageFeature.token])
	public static selectedLanguage(state: LanguageStateModel): Language {
		return state.selectedLanguage;
	}

	@Action(LanguageActions.GetLanguage, { cancelUncompleted: true })
	public getLanguage(context: StateContext<LanguageStateModel>) {
		return this.cacheService.get<Language>("selectedLanguage").pipe(
			tap((selectedLanguage) => {
				if (!selectedLanguage) return;

				context.patchState({ selectedLanguage });
			}),
		);
	}

	@Action(LanguageActions.SetLanguage, { cancelUncompleted: true })
	public setLanguage(context: StateContext<LanguageStateModel>, action: InstanceType<typeof LanguageActions.SetLanguage>): Observable<void> {
		const state = context.getState();

		const selectedLanguage = state.data.languages.find((language) => language.code === action.languageCode);
		if (!selectedLanguage) return of(void 0);

		return this.cacheService.set("selectedLanguage", selectedLanguage).pipe(
			tap(() => {
				context.patchState({ selectedLanguage });
			}),
		);
	}

	@Action(LanguageActions.FetchAll, { cancelUncompleted: true })
	public fetchLanguages(context: StateContext<LanguageStateModel>): Observable<void> {
		const request$ = this.http.get<LanguageResponse>(environment.api.endpoints.languages);

		return this.fetch(context, request$).pipe(
			switchMap(() => {
				const state = context.getState();
				if (state.selectedLanguage.code) return of(void 0);

				const firstLanguage = state.data.languages.at(0);
				if (!firstLanguage) return of(void 0);

				return context.dispatch(new LanguageActions.SetLanguage(firstLanguage.code));
			}),
		);
	}
}
