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
import type { Delegate } from "@/types";
import type { QuestionGroup, QuestionGroupWithOneTranslation, QuestionGroupWithQuestion, QuestionResponse, QuestionWithOneTranslation } from "./question.models";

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
	public static allQuestionGroups(response: QuestionResponse): QuestionGroup[] {
		return response.questionGroups;
	}

	@Selector([QuestionState.allQuestionGroups])
	public static questionGroupsWithOneTranslation(questionGroups: QuestionGroup[]): Delegate<QuestionGroupWithOneTranslation[], [string]> {
		return (languageCode: string) => {
			return questionGroups.map((qg): QuestionGroupWithOneTranslation => {
				const questionGroupTranslation = qg.translations.find((t) => t.language_code === languageCode) ?? null;
				if (questionGroupTranslation === null) throw new Error(`No translation found for question group ${qg.code} in language ${languageCode}`);

				const questionsWithOneTranslation = qg.questions.map((q): QuestionWithOneTranslation => {
					const questionTranslation = q.translations.find((t) => t.language_code === languageCode) ?? null;
					if (questionTranslation === null) throw new Error(`No translation found for question ${q.question_id} in language ${languageCode}`);

					return { question_id: q.question_id, qg_id: q.qg_id, translation: questionTranslation };
				});

				return { qg_id: qg.qg_id, code: qg.code, translation: questionGroupTranslation, questions: questionsWithOneTranslation };
			});
		};
	}

	@Selector([QuestionState.questionGroupsWithOneTranslation, LanguageState.selectedLanguage])
	public static questionGroupsWithSelectedLanguageTranslation(questionGroupsWithOneTranslation: Delegate<QuestionGroupWithOneTranslation[], [string]>, selectedLanguage: Language): QuestionGroupWithOneTranslation[] {
		return questionGroupsWithOneTranslation(selectedLanguage.code);
	}

	@Selector([QuestionState.allQuestionGroups])
	public static questionGroupWithQuestionByCodeAndQuestionId(questionGroups: QuestionGroup[]): Delegate<QuestionGroupWithQuestion, [string, number]> {
		return (questionGroupCode: string, questionId: number): QuestionGroupWithQuestion => {
			const questionGroup = questionGroups.find((qg) => qg.code === questionGroupCode);
			if (!questionGroup) throw new Error(`Question group not found for code ${questionGroupCode}`);

			const question = questionGroup.questions.find((q) => q.question_id === questionId);
			if (!question) throw new Error(`Question not found for id ${questionId} in question group ${questionGroupCode}`);

			return { question, questionGroup };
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
