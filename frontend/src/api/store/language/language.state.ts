import { inject, Service } from "@angular/core";
import { Action, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, createCachedSelectors, fetchWithCache } from "@/api/cache";
import { LanguageService } from "@/api/services";
import { LanguageActions } from "./language.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { Language } from "@/api/models";

const LanguageToken = new StateToken<CachedStateModel<Language[]>>("LanguageStateToken");

export const LanguageSelectors = createCachedSelectors(LanguageToken);

@State({
	name: LanguageToken,
	defaults: createCachedDefaults<Language[]>([]),
})
@Service({ autoProvided: false })
export class LanguageState {
	private readonly languageService: LanguageService = inject(LanguageService);

	@Action(LanguageActions.FetchAll, { cancelUncompleted: true })
	public fetchLanguages(context: StateContext<CachedStateModel<Language[]>>): Observable<Language[]> {
		const request$ = this.languageService.fetchLanguages();

		return fetchWithCache(context, request$);
	}
}
