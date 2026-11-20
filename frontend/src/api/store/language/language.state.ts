import { inject, Service } from "@angular/core";
import { Action, Selector, State, StateToken } from "@ngxs/store";
import { tap } from "rxjs";

import { LanguageService } from "@/api/services";
import { LanguageActions } from "./language.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { Language } from "@/api/models";

interface LanguageStateModel {
	languages: Language[];
}

const LanguageStateToken = new StateToken<LanguageStateModel>("LanguageStateToken");

@State({
	name: LanguageStateToken,
	defaults: {
		languages: [],
	},
})
@Service({ autoProvided: false })
export class LanguageState {
	private readonly languageService: LanguageService = inject(LanguageService);

	@Selector()
	public static getLanguages(state: LanguageStateModel): Language[] {
		return state.languages;
	}

	@Action(LanguageActions.FetchAll, { cancelUncompleted: true })
	public fetchLanguages(context: StateContext<LanguageStateModel>): Observable<Language[]> {
		return this.languageService.fetchLanguages().pipe(tap((languages) => context.patchState({ languages })));
	}
}
