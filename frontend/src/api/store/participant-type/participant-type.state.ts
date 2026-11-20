import { inject, Service } from "@angular/core";
import { Action, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, createCachedSelectors, fetchWithCache } from "@/api/cache";
import { ParticipantTypeService } from "@/api/services";
import { ParticipantTypeActions } from "./participant-type.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { ParticipantType } from "@/api/models";

const ParticipantTypeToken = new StateToken<CachedStateModel<ParticipantType[]>>("ParticipantTypeStateToken");

export const ParticipantTypeSelectors = createCachedSelectors(ParticipantTypeToken);

@State({
	name: ParticipantTypeToken,
	defaults: createCachedDefaults<ParticipantType[]>([]),
})
@Service({ autoProvided: false })
export class ParticipantTypeState {
	private readonly participantTypeService: ParticipantTypeService = inject(ParticipantTypeService);

	@Action(ParticipantTypeActions.FetchAll, { cancelUncompleted: true })
	public fetchParticipantTypes(context: StateContext<CachedStateModel<ParticipantType[]>>): Observable<ParticipantType[]> {
		const request$ = this.participantTypeService.fetchParticipantTypes();

		return fetchWithCache(context, request$);
	}
}
