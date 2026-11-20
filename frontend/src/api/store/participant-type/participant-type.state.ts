import { inject, Service } from "@angular/core";
import { Action, Selector, State, StateToken } from "@ngxs/store";
import { tap } from "rxjs";

import { ParticipantTypeService } from "@/api/services";
import { ParticipantTypeActions } from "./participant-type.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { ParticipantType } from "@/api/models";

interface ParticipantTypeStateModel {
	participantTypes: ParticipantType[];
}

const ParticipantTypeStateToken = new StateToken<ParticipantTypeStateModel>("ParticipantTypeStateToken");

@State({
	name: ParticipantTypeStateToken,
	defaults: {
		participantTypes: [],
	},
})
@Service({ autoProvided: false })
export class ParticipantTypeState {
	private readonly participantTypeService: ParticipantTypeService = inject(ParticipantTypeService);

	@Selector()
	public static getParticipantTypes(state: ParticipantTypeStateModel): ParticipantType[] {
		return state.participantTypes;
	}

	@Action(ParticipantTypeActions.FetchAll, { cancelUncompleted: true })
	public fetchParticipantTypes(context: StateContext<ParticipantTypeStateModel>): Observable<ParticipantType[]> {
		return this.participantTypeService.fetchParticipantTypes().pipe(tap((participantTypes) => context.patchState({ participantTypes })));
	}
}
