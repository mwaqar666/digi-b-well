import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";

import { createCachedFeature } from "@/api/operators";
import { SectionActions } from "./section.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { Delegate, Optional } from "@/types";
import type { Section, SectionResponse } from "./section.models";

export const SectionFeature = createCachedFeature<SectionResponse, CachedFeatureModel<SectionResponse>, [string], typeof SectionActions.FetchAll>({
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
	public static section(response: SectionResponse): Delegate<Section, [string]> {
		return (code: string): Section => {
			const section: Optional<Section> = response.sections.find((section) => section.code === code);
			if (section) return section;

			throw new Error(`Section with code "${code}" not found.`);
		};
	}

	@Action(SectionActions.FetchAll, { cancelUncompleted: true })
	public fetchSections(context: StateContext<CachedFeatureModel<SectionResponse>>, action: InstanceType<typeof SectionActions.FetchAll>): Observable<void> {
		const { participantType } = action;
		const request$ = this.http.get<SectionResponse>(`/api/section/${participantType}`);

		return this.fetch(context, request$, [participantType]);
	}
}
