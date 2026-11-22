import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { map } from "rxjs";

import type { Observable } from "rxjs";

import type { AnswerOption, AnswerOptionResponse, Language, LanguageResponse, ParticipantType, ParticipantTypeResponse, QuestionGroup, QuestionResponse, Section, SectionResponse } from "@/api/models";

@Service()
export class ApiService {
	private readonly http = inject(HttpClient);

	public fetchLanguages(): Observable<Language[]> {
		return this.http.get<LanguageResponse>("/api/language").pipe(map((response) => response.languages));
	}

	public fetchParticipantTypes(): Observable<ParticipantType[]> {
		return this.http.get<ParticipantTypeResponse>("/api/participant-type").pipe(map((response) => response.participantTypes));
	}

	public fetchSections(participantType: string): Observable<Section[]> {
		return this.http.get<SectionResponse>(`/api/section/${participantType}`).pipe(map((response) => response.sections));
	}

	public fetchAnswerOptions(): Observable<AnswerOption[]> {
		return this.http.get<AnswerOptionResponse>("/api/answer-option").pipe(map((response) => response.answerOptions));
	}

	public fetchQuestions(participantType: string, section: string): Observable<QuestionGroup[]> {
		return this.http.get<QuestionResponse>(`/api/section/${participantType}/${section}`).pipe(map((response) => response.questionGroups));
	}
}
