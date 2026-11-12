import { effect, Injectable, signal } from "@angular/core";

import { AssessmentLanguage, getAssessmentSections, ParticipantType } from "@/pages/assessment-tool/store";

import type { Signal, WritableSignal } from "@angular/core";

import type { AnswerOption, IQuestionGroup } from "@/pages/assessment-tool/store";
import type { TLanguageCode, TParticipantType } from "@/pages/assessment-tool/store/assessment.type";

@Injectable({
	providedIn: "root",
})
export class AssessmentService {
	private readonly _questionAnswers: WritableSignal<Record<string, AnswerOption>> = signal<Record<string, AnswerOption>>({});
	private readonly _participantType: WritableSignal<TParticipantType> = signal<TParticipantType>(ParticipantType.Employee);
	private readonly _language: WritableSignal<TLanguageCode> = signal<TLanguageCode>(AssessmentLanguage.English);
	private readonly _participantName: WritableSignal<string> = signal<string>("");

	public constructor() {
		this.syncParticipantStateWithLocalStorage();
		this.syncQuestionAnswersWithLocalStorage();
	}

	public checkIfIsFirstQuestion(sectionId: string, questionGroupIndex: number, questionIndex: number): boolean {
		const isFirstSection = this.getCurrentSections().findIndex((section) => section.sectionId === sectionId) === 0;
		return isFirstSection && questionGroupIndex === 0 && questionIndex === 0;
	}

	public checkIfIsLastQuestion(sectionId: string, questionGroupIndex: number, questionIndex: number, questionGroups: IQuestionGroup[]): boolean {
		const currentSections = this.getCurrentSections();
		const isLastSection = currentSections.findIndex((section) => section.sectionId === sectionId) === currentSections.length - 1;
		const isLastGroup = questionGroupIndex === questionGroups.length - 1;
		const currentGroup = questionGroups.at(questionGroupIndex);
		const isLastInQuestionGroup = currentGroup ? questionIndex === currentGroup.questionGroupQuestions.length - 1 : false;
		return isLastSection && isLastGroup && isLastInQuestionGroup;
	}

	public calculateSectionProgress(groups: IQuestionGroup[], currentGroupIndex: number, currentQuestionIndex: number): number {
		const { totalQuestions, completedQuestions } = groups.reduce(
			(acc, group, index) => {
				const groupLength = group.questionGroupQuestions.length;
				acc.totalQuestions += groupLength;

				if (index < currentGroupIndex) {
					acc.completedQuestions += groupLength;
				} else if (index === currentGroupIndex) {
					acc.completedQuestions += currentQuestionIndex + 1;
				}

				return acc;
			},
			{ totalQuestions: 0, completedQuestions: 0 },
		);

		return totalQuestions === 0 ? 0 : (completedQuestions / totalQuestions) * 100;
	}

	public getQuestionAnswers(): Signal<Record<string, AnswerOption>> {
		return this._questionAnswers.asReadonly();
	}

	public getParticipantType(): TParticipantType {
		return this._participantType();
	}

	public getLanguage(): TLanguageCode {
		return this._language();
	}

	public getParticipantName(): string {
		return this._participantName();
	}

	public getCurrentSections() {
		return getAssessmentSections(this._participantType(), this._language());
	}

	public setParticipantType(participantType: TParticipantType): void {
		this._participantType.set(participantType);
	}

	public setLanguage(language: TLanguageCode): void {
		this._language.set(language);
	}

	public setParticipantName(participantName: string): void {
		this._participantName.set(participantName);
	}

	public setQuestionAnswer(questionId: string, answer: AnswerOption): void {
		this._questionAnswers.update((answers) => ({
			...answers,
			[questionId]: answer,
		}));
	}

	public resetQuestionAnswers(): void {
		this._questionAnswers.set({});
	}

	public resetParticipantMetadata(): void {
		this._language.set(AssessmentLanguage.English);
		this._participantName.set("");
	}

	private syncParticipantStateWithLocalStorage(): void {
		const savedParticipantType = localStorage.getItem("digiBAssessmentParticipantType") as TParticipantType | null;
		const savedLanguage = localStorage.getItem("digiBAssessmentLanguage") as TLanguageCode | null;
		const savedParticipantName = localStorage.getItem("digiBAssessmentParticipantName");

		if (savedParticipantType) this._participantType.set(savedParticipantType);
		if (savedLanguage) this._language.set(savedLanguage);
		if (savedParticipantName) this._participantName.set(savedParticipantName);

		effect(() => {
			localStorage.setItem("digiBAssessmentParticipantType", this._participantType());
			localStorage.setItem("digiBAssessmentLanguage", this._language());
			localStorage.setItem("digiBAssessmentParticipantName", this._participantName());
		});
	}

	private syncQuestionAnswersWithLocalStorage(): void {
		const savedAnswers = localStorage.getItem("digiBAssessmentAnswers");
		if (savedAnswers) this._questionAnswers.set(JSON.parse(savedAnswers));

		effect(() => {
			const questionAnswers = this._questionAnswers();
			localStorage.setItem("digiBAssessmentAnswers", JSON.stringify(questionAnswers));
		});
	}
}
