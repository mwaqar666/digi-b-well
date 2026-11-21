import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { map } from "rxjs";

import type { Observable } from "rxjs";

import type { Section, SectionResponse } from "@/api/models";

@Service()
export class SectionService {
	private readonly http = inject(HttpClient);

	public fetchSections(participantTypeCode: string): Observable<Section[]> {
		return this.http.get<SectionResponse>(`/api/section/${participantTypeCode}`).pipe(map((response) => response.sections));
	}
}
