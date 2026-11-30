import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Action, Selector, State, StateToken, Store } from "@ngxs/store";
import { type Observable, tap } from "rxjs";

import { QuestionState } from "@/assessment/states/question";
import { SectionState } from "@/assessment/states/section";
import { environment } from "@/environment";
import { AnswerOptionState } from "@/store/states/answer-option";
import { AssessmentActions } from "./assessment.actions";

import type { StateContext } from "@ngxs/store";

import type { Delegate, Nullable } from "@/types";
import type { Assessment, AssessmentResponse } from "./assessment.models";

const AssessmentToken = new StateToken<Assessment>("assessment");

@State({
	name: AssessmentToken,
	defaults: {
		participantType: "leader",
		answers: {},
		response: null,
	},
})
@Service({ autoProvided: false })
export class AssessmentState {
	private readonly store = inject(Store);
	private readonly http = inject(HttpClient);

	@Selector([AssessmentToken])
	public static getAnswerOption(state: Assessment): Delegate<Nullable<number>, [number, string, string]> {
		return (questionId: number, questionGroupCode: string, sectionCode: string): Nullable<number> => {
			const questionGroupAnswerMap = state.answers[sectionCode];
			if (!questionGroupAnswerMap) return null;

			const questionAnswerMap = questionGroupAnswerMap[questionGroupCode];
			if (!questionAnswerMap) return null;

			return questionAnswerMap[questionId] ?? null;
		};
	}

	@Selector([AssessmentToken, SectionState.questionCount])
	public static assessmentProgress(state: Assessment, questionCount: number): number {
		const answeredQuestionsLength = Object.values(state.answers)
			.flatMap((groupAnswerMap) => Object.values(groupAnswerMap))
			.flatMap((questionAnswerMap) => Object.values(questionAnswerMap)).length;

		return (answeredQuestionsLength / questionCount) * 100;
	}

	@Selector([AssessmentToken])
	public static response(state: Assessment): Nullable<AssessmentResponse> {
		return state.response;
	}

	@Action(AssessmentActions.SetAnswerOption)
	public setAnswerOption(context: StateContext<Assessment>, action: InstanceType<typeof AssessmentActions.SetAnswerOption>): void {
		const sectionSelector = this.store.selectSnapshot(SectionState.sectionByCode);
		const section = sectionSelector(action.sectionCode);

		const questionGroupWithQuestionSelector = this.store.selectSnapshot(QuestionState.questionGroupWithQuestionByCodeAndQuestionId);
		const { question, questionGroup } = questionGroupWithQuestionSelector(action.questionGroupCode, action.questionId);

		const answerOptionSelector = this.store.selectSnapshot(AnswerOptionState.answerOptionById);
		const answerOption = answerOptionSelector(action.answerOptionId);

		const state = context.getState();
		const questionGroupAnswerMap = state.answers[section.code] ?? {};
		const questionAnswerMap = questionGroupAnswerMap[questionGroup.code] ?? {};

		context.patchState({
			answers: {
				...state.answers,
				[section.code]: {
					...questionGroupAnswerMap,
					[questionGroup.code]: {
						...questionAnswerMap,
						[question.question_id]: answerOption.ao_id,
					},
				},
			},
		});
	}

	@Action(AssessmentActions.SetParticipantType)
	public setAssessmentType(context: StateContext<Assessment>, action: InstanceType<typeof AssessmentActions.SetParticipantType>): void {
		context.patchState({ participantType: action.participantType });
	}

	@Action(AssessmentActions.CalculateResult, { cancelUncompleted: true })
	public calculateResult(context: StateContext<Assessment>): Observable<AssessmentResponse> {
		const state = context.getState();

		return this.http.post<AssessmentResponse>(environment.api.endpoints.assessmentSubmit, state).pipe(
			tap((response: AssessmentResponse) => {
				context.patchState({ response });
			}),
		);
	}
}
