import { inject, Service } from "@angular/core";
import { Action, createPropertySelectors, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, fetchWithCache } from "@/api/cache";
import { LanguageService } from "@/api/services";
import { LanguageActions } from "./language.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { Language } from "@/api/models";
import type { Nullable } from "@/types";

const LanguageToken = new StateToken<CachedStateModel<Language[]>>("LanguageStateToken");

@State({
	name: LanguageToken,
	defaults: createCachedDefaults<Language[]>([]),
})
@Service({ autoProvided: false })
export class LanguageState {
	public static slices = createPropertySelectors(LanguageToken);

	private readonly languageService: LanguageService = inject(LanguageService);

	@Action(LanguageActions.FetchAll, { cancelUncompleted: true })
	public fetchLanguages(context: StateContext<CachedStateModel<Language[]>>): Observable<Nullable<Language[]>> {
		const request$ = this.languageService.fetchLanguages();

		return fetchWithCache(context, request$);
	}
}
