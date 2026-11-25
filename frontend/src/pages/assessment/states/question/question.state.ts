import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State } from "@ngxs/store";

import { createApiFeatureWithCache } from "@/api/operators";
import { environment } from "@/environment";
import { LanguageState } from "@/store/states/language";
import { QuestionActions } from "./question.actions";

import type { StateContext } from "@ngxs/store";
import type { Observable } from "rxjs";

import type { CachedFeatureModel } from "@/api/interfaces";
import type { Language } from "@/store/states/language";
import type { Delegate, Nullable } from "@/types";
import type { Question, QuestionGroup, QuestionGroupTranslation, QuestionResponse, QuestionTranslation } from "./question.models";

export const QuestionFeature = createApiFeatureWithCache<QuestionResponse, CachedFeatureModel<QuestionResponse>, [string, string], typeof QuestionActions.FetchAll>({
	name: "questions",
	initialData: {
		questionGroups: [],
	},
	fetchAction: QuestionActions.FetchAll,
});

@State({
	name: QuestionFeature.token,
	defaults: QuestionFeature.defaults,
})
@Service({ autoProvided: false })
export class QuestionState {
	private readonly http = inject(HttpClient);
	private readonly fetch = QuestionFeature.fetcher();

	@Selector([QuestionFeature.selectors.data])
	public static questionGroupByCode(response: QuestionResponse): Delegate<Nullable<QuestionGroup>, [string]> {
		return (code: string) => {
			return response.questionGroups.find((qg) => qg.code === code) ?? null;
		};
	}

	@Selector([QuestionState.questionGroupByCode])
	public static questionGroupTranslationByLanguage(questionGroupByCode: Delegate<Nullable<QuestionGroup>, [string]>): Delegate<Nullable<QuestionGroupTranslation>, [string, string]> {
		return (code: string, languageCode: string) => {
			const questionGroup = questionGroupByCode(code);
			if (!questionGroup) return null;

			return questionGroup.translations.find((t) => t.language_code === languageCode) ?? null;
		};
	}

	@Selector([QuestionState.questionGroupTranslationByLanguage, LanguageState.selectedLanguage])
	public static questionGroupTranslationBySelectedLanguage(
		questionGroupTranslationByLanguage: Delegate<Nullable<QuestionGroupTranslation>, [string, string]>,
		selectedLanguage: Language,
	): Delegate<Nullable<QuestionGroupTranslation>, [string]> {
		return (code: string) => {
			return questionGroupTranslationByLanguage(code, selectedLanguage.code) ?? null;
		};
	}

	@Selector([QuestionState.questionGroupByCode])
	public static questionsByQuesionGroup(questionGroupByCode: Delegate<Nullable<QuestionGroup>, [string]>): Delegate<Nullable<Question[]>, [string]> {
		return (code: string) => {
			const questionGroup = questionGroupByCode(code);
			if (!questionGroup) return null;

			return questionGroup.questions;
		};
	}

	@Selector([QuestionState.questionsByQuesionGroup])
	public static questionTranslationsByLanguage(questionsByQuesionGroup: Delegate<Nullable<Question[]>, [string]>): Delegate<Nullable<QuestionTranslation>, [string, number, string]> {
		return (groupCode: string, questionId: number, languageCode: string) => {
			const questions = questionsByQuesionGroup(groupCode);
			if (!questions) return null;

			const question = questions.find((q) => q.question_id === questionId);
			if (!question) return null;

			return question.translations.find((t) => t.language_code === languageCode) ?? null;
		};
	}

	@Selector([QuestionState.questionTranslationsByLanguage, LanguageState.selectedLanguage])
	public static questionTranslationBySelectedLanguage(
		questionTranslationsByLanguage: Delegate<Nullable<QuestionTranslation>, [string, number, string]>,
		selectedLanguage: Language,
	): Delegate<Nullable<QuestionTranslation>, [string, number]> {
		return (groupCode: string, questionId: number) => {
			return questionTranslationsByLanguage(groupCode, questionId, selectedLanguage.code);
		};
	}

	@Action(QuestionActions.FetchAll)
	public fetchQuestions(context: StateContext<CachedFeatureModel<QuestionResponse>>, action: InstanceType<typeof QuestionActions.FetchAll>): Observable<void> {
		const { participantType, section } = action;
		const url = environment.api.endpoints.questions.replace("{participantType}", participantType).replace("{section}", section);
		const request$ = this.http.get<QuestionResponse>(url);

		return this.fetch(context, request$, [participantType, section]);
	}
}
