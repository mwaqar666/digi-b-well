import { inject, Service } from "@angular/core";
import { Action, createPropertySelectors, Selector, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, fetchWithCache } from "@/api/cache";
import { ParticipantTypeService } from "@/api/services";
import { ParticipantTypeActions } from "./participant-type.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { ParticipantType } from "@/api/models";
import type { Delegate, Nullable, Optional } from "@/types";

const ParticipantTypeToken = new StateToken<CachedStateModel<ParticipantType[]>>("ParticipantTypeStateToken");

@State({
	name: ParticipantTypeToken,
	defaults: createCachedDefaults<ParticipantType[]>([]),
})
@Service({ autoProvided: false })
export class ParticipantTypeState {
	public static slices = createPropertySelectors(ParticipantTypeToken);

	private readonly participantTypeService: ParticipantTypeService = inject(ParticipantTypeService);

	@Selector([ParticipantTypeState.slices.data])
	public static participantTypeByCode(participantTypes: ParticipantType[]): Delegate<ParticipantType, [string]> {
		return (code: string): ParticipantType => {
			const participantType: Optional<ParticipantType> = participantTypes.find((type) => type.code === code);

			if (participantType) return participantType;

			throw new Error(`Participant type with code "${code}" not found`);
		};
	}

	@Action(ParticipantTypeActions.FetchAll, { cancelUncompleted: true })
	public fetchParticipantTypes(context: StateContext<CachedStateModel<ParticipantType[]>>): Observable<Nullable<ParticipantType[]>> {
		const request$ = this.participantTypeService.fetchParticipantTypes();

		return fetchWithCache(context, request$);
	}
}
