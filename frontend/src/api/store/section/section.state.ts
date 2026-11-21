import { inject, Service } from "@angular/core";
import { Action, createPropertySelectors, State, StateToken } from "@ngxs/store";

import { createCachedDefaults, fetchWithCache } from "@/api/cache";
import { SectionService } from "@/api/services";
import { SectionActions } from "./section.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedStateModel } from "@/api/cache";
import type { Section } from "@/api/models";
import type { Nullable } from "@/types";

const SectionToken = new StateToken<CachedStateModel<Section[]>>("SectionStateToken");

@State({
	name: SectionToken,
	defaults: createCachedDefaults<Section[]>([]),
})
@Service({ autoProvided: false })
export class SectionState {
	public static slices = createPropertySelectors(SectionToken);

	private readonly sectionService: SectionService = inject(SectionService);

	@Action(SectionActions.FetchAll, { cancelUncompleted: true })
	public fetchSections(context: StateContext<CachedStateModel<Section[]>>, action: InstanceType<typeof SectionActions.FetchAll>): Observable<Nullable<Section[]>> {
		const request$ = this.sectionService.fetchSections(action.participantType);

		return fetchWithCache(context, request$);
	}
}
