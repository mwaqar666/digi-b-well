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
import type { Section, SectionResponse, SectionWithOneTranslation } from "./section.models";

export const SectionFeature = createApiFeatureWithCache<SectionResponse, CachedFeatureModel<SectionResponse>, [string], typeof SectionActions.FetchAll>({
	name: "sections",
	initialData: {
		sections: [],
		questionsCount: 0,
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
	public static allSections(response: SectionResponse): Section[] {
		return response.sections;
	}

	@Selector([SectionFeature.selectors.data])
	public static sectionQuestionCount(response: SectionResponse): number {
		return response.questionsCount;
	}

	@Selector([SectionState.allSections])
	public static sectionByCode(sections: Section[]): Delegate<Nullable<Section>, [string]> {
		return (code: string) => {
			return sections.find((s) => s.code === code) ?? null;
		};
	}

	@Selector([SectionState.allSections])
	public static firstSection(sections: Section[]): Nullable<Section> {
		return sections.at(0) ?? null;
	}

	@Selector([SectionState.allSections])
	public static sectionsWithOneTranslation(sections: Section[]): Delegate<SectionWithOneTranslation[], [string]> {
		return (languageCode: string) => {
			return sections.map((s): SectionWithOneTranslation => {
				const { code, section_id, translations } = s;

				const translation = translations.find((t) => t.language_code === languageCode);
				if (!translation) throw new Error("No translation found for section with code: " + code + " and language: " + languageCode);

				return { code, section_id, translation };
			});
		};
	}

	@Selector([SectionState.sectionsWithOneTranslation, LanguageState.selectedLanguage])
	public static sectionsWithSelectedLanguageTranslation(sectionsWithOneTranslation: Delegate<SectionWithOneTranslation[], [string]>, selectedLanguage: Language): SectionWithOneTranslation[] {
		return sectionsWithOneTranslation(selectedLanguage.code);
	}

	@Action(SectionActions.FetchAll, { cancelUncompleted: true })
	public fetchSections(context: StateContext<CachedFeatureModel<SectionResponse>>, action: InstanceType<typeof SectionActions.FetchAll>): Observable<void> {
		const { participantType } = action;
		const url = environment.api.endpoints.sections.replace("{participantType}", participantType);
		const request$ = this.http.get<SectionResponse>(url);

		return this.fetch(context, request$, [participantType]);
	}
}
