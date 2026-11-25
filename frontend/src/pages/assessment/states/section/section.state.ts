import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { SectionActions } from "./section.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { SectionResponse } from "./section.models";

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

	@Action(SectionActions.FetchAll, { cancelUncompleted: true })
	public fetchSections(context: StateContext<CachedFeatureModel<SectionResponse>>, action: InstanceType<typeof SectionActions.FetchAll>): Observable<void> {
		const { participantType } = action;
		const url = environment.api.endpoints.sections.replace("{participantType}", participantType);
		const request$ = this.http.get<SectionResponse>(url);

		return this.fetch(context, request$, [participantType]);
	}
}
