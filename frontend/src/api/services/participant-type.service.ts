import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { map } from "rxjs";

import type { Observable } from "rxjs";

import type { ParticipantType, ParticipantTypeResponse } from "@/api/models";

@Service()
export class ParticipantTypeService {
	private readonly http = inject(HttpClient);

	public fetchParticipantTypes(): Observable<ParticipantType[]> {
		return this.http.get<ParticipantTypeResponse>("/api/participant-type").pipe(map((response) => response.participantTypes));
	}
}
