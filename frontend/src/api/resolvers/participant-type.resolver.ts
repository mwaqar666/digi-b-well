import { dispatch } from "@ngxs/store";

import { ParticipantTypeActions } from "@/api/store";

import type { MaybeAsync, RedirectCommand, ResolveFn } from "@angular/router";
import type { AsyncReturnType } from "@ngxs/store";

export const participantTypeStateResolver: ResolveFn<AsyncReturnType<void>> = (): MaybeAsync<AsyncReturnType<void> | RedirectCommand> => {
	const fetchParticipantTypes = dispatch(ParticipantTypeActions.FetchAll);

	return fetchParticipantTypes();
};
