import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { ParticipantTypeActions } from "./participant-type.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { ParticipantTypeResponse } from "./participant-type.models";

export const ParticipantTypeFeature = createApiFeatureWithCache<ParticipantTypeResponse, CachedFeatureModel<ParticipantTypeResponse>, [], typeof ParticipantTypeActions.FetchAll>({
	name: "participantTypes",
	initialData: {
		participantTypes: [],
	},
	fetchAction: ParticipantTypeActions.FetchAll,
});

@State({
	name: ParticipantTypeFeature.token,
	defaults: ParticipantTypeFeature.defaults,
})
@Service({ autoProvided: false })
export class ParticipantTypeState {
	private readonly http = inject(HttpClient);
	private readonly fetch = ParticipantTypeFeature.fetcher();

	@Action(ParticipantTypeActions.FetchAll, { cancelUncompleted: true })
	public fetchParticipantTypes(context: StateContext<CachedFeatureModel<ParticipantTypeResponse>>): Observable<void> {
		const request$ = this.http.get<ParticipantTypeResponse>(environment.api.endpoints.participantTypes);

		return this.fetch(context, request$);
	}
}
