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
		answers: {
			technological: {
				demand: {
					"51": 4,
					"52": 5,
					"53": 4,
					"54": 3,
					"55": 4,
				},
				resource: {
					"56": 5,
					"57": 3,
					"58": 4,
					"59": 5,
					"60": 3,
				},
			},
			individual: {
				demand: {
					"61": 2,
					"62": 4,
					"63": 5,
					"64": 2,
					"65": 4,
				},
				resource: {
					"66": 3,
					"67": 5,
					"68": 5,
					"69": 4,
					"70": 3,
				},
			},
			group: {
				demand: {
					"71": 4,
					"72": 5,
					"73": 2,
					"74": 4,
					"75": 3,
				},
				resource: {
					"76": 4,
					"77": 5,
					"78": 4,
					"79": 5,
					"80": 3,
				},
			},
			leadership: {
				demand: {
					"81": 4,
					"82": 5,
					"83": 2,
					"84": 4,
					"85": 1,
				},
				resource: {
					"86": 3,
					"87": 2,
					"88": 5,
					"89": 4,
					"90": 3,
				},
			},
			organizational: {
				demand: {
					"91": 2,
					"92": 4,
					"93": 3,
					"94": 5,
					"95": 4,
				},
				resource: {
					"96": 3,
					"97": 4,
					"98": 5,
					"99": 4,
					"100": 3,
				},
			},
			overarching: {
				demand: {
					"101": 5,
					"102": 3,
					"103": 5,
					"104": 2,
					"105": 3,
					"106": 1,
					"107": 5,
					"108": 3,
					"109": 4,
					"110": 2,
				},
				resource: {
					"111": 4,
					"112": 3,
					"113": 2,
					"114": 5,
					"115": 4,
					"116": 2,
					"117": 3,
					"118": 4,
					"119": 5,
					"120": 2,
				},
			},
		},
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
