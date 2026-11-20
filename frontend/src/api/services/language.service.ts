import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { map } from "rxjs";

import type { Observable } from "rxjs";

import type { Language, LanguageResponse } from "@/api/models";

@Service()
export class LanguageService {
	private readonly http = inject(HttpClient);

	public fetchLanguages(): Observable<Language[]> {
		return this.http.get<LanguageResponse>("/api/language").pipe(map((response) => response.languages));
	}
}
