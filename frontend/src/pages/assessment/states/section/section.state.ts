import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { LanguageState } from "@/store/states/language";
import { SectionActions } from "./section.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { Language } from "@/store/states/language";
import type { Delegate, Nullable } from "@/types";
import type { Section, SectionResponse, SectionTranslation } from "./section.models";

export const SectionFeature = createApiFeatureWithCache<SectionResponse, CachedFeatureModel<SectionResponse>, [string], typeof SectionActions.FetchAll>({
	name: "sections",
	initialData: {
		sections: [],
	},
	fetchAction: SectionActions.FetchAll,
});

@State({
	name: SectionFeature.token,
	defaults: SectionFeature.defaults,
})
@Service({ autoProvided: false })
export class SectionState {
	private readonly http = inject(HttpClient);
	private readonly fetch = SectionFeature.fetcher();

	@Selector([SectionFeature.selectors.data])
	public static sectionByCode(response: SectionResponse): Delegate<Nullable<Section>, [string]> {
		return (code: string) => {
			return response.sections.find((s) => s.code === code) ?? null;
		};
	}

	@Selector([SectionFeature.selectors.data])
	public static firstSection(response: SectionResponse): Nullable<Section> {
		return response.sections.at(0) ?? null;
	}

	@Selector([SectionState.sectionByCode])
	public static translationByLanguage(sectionByCode: Delegate<Nullable<Section>, [string]>): Delegate<Nullable<SectionTranslation>, [string, string]> {
		return (code: string, languageCode: string) => {
			const section = sectionByCode(code);
			if (!section) return null;

			return section.translations.find((t) => t.language_code === languageCode) ?? null;
		};
	}

	@Selector([SectionState.translationByLanguage, LanguageState.selectedLanguage])
	public static translationBySelectedLanguage(
		translationByLanguage: Delegate<Nullable<SectionTranslation>, [string, string]>,
		selectedLanguage: Language,
	): Delegate<Nullable<SectionTranslation>, [string]> {
		return (code: string) => {
			return translationByLanguage(code, selectedLanguage.code) ?? null;
		};
	}

	@Action(SectionActions.FetchAll, { cancelUncompleted: true })
	public fetchSections(context: StateContext<CachedFeatureModel<SectionResponse>>, action: InstanceType<typeof SectionActions.FetchAll>): Observable<void> {
		const { participantType } = action;
		const url = environment.api.endpoints.sections.replace("{participantType}", participantType);
		const request$ = this.http.get<SectionResponse>(url);

		return this.fetch(context, request$, [participantType]);
	}
}
