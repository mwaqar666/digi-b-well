import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";

import { createCachedFeature } from "@/api/operators";
import { ParticipantTypeActions } from "./participant-type.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { Delegate, Optional } from "@/types";
import type { ParticipantType, ParticipantTypeResponse } from "./participant-type.models";

export const ParticipantTypeFeature = createCachedFeature<ParticipantTypeResponse, CachedFeatureModel<ParticipantTypeResponse>, [], typeof ParticipantTypeActions.FetchAll>({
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

	@Selector([ParticipantTypeFeature.selectors.data])
	public static participantTypeByCode(response: ParticipantTypeResponse): Delegate<ParticipantType, [string]> {
		return (code: string): ParticipantType => {
			const participantType: Optional<ParticipantType> = response.participantTypes.find((type) => type.code === code);
			if (participantType) return participantType;

			throw new Error(`Participant type with code "${code}" not found`);
		};
	}

	@Action(ParticipantTypeActions.FetchAll, { cancelUncompleted: true })
	public fetchParticipantTypes(context: StateContext<CachedFeatureModel<ParticipantTypeResponse>>): Observable<void> {
		const request$ = this.http.get<ParticipantTypeResponse>("/api/participant-type");

		return this.fetch(context, request$);
	}
}
