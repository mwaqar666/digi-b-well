import { Component, computed, inject, input, output, signal } from "@angular/core";
import { dispatch, select } from "@ngxs/store";

import { AssessmentActions, AssessmentState } from "@/assessment/states/assessment";
import { ToNumberPipe } from "@/pipes";
import { AnswerOptionState } from "@/store/states/answer-option";

import type { QuestionGroupWithOneTranslation } from "@/assessment/states/question";
import type { SectionWithOneTranslation } from "@/assessment/states/section";

@Component({
	selector: "app-question-box",
	templateUrl: "./question-box.html",
	styleUrl: "./question-box.scss",
	providers: [ToNumberPipe],
})
export class QuestionBox {
	// Inputs
	public readonly section = input.required<SectionWithOneTranslation>();
	public readonly questionGroup = input.required<QuestionGroupWithOneTranslation>();

	// Outputs
	public readonly answerSelected = output<number>();

	public readonly continue = output<void>();
	public readonly back = output<void>();

	// States
	public readonly answerOptionWithSelectedLanguageTranslationSelector = select(AnswerOptionState.answerOptionWithSelectedLanguageTranslation);
	public readonly getSelectedAnswerOptionSelector = select(AssessmentState.getAnswerOption);
	public readonly currentQuestionIndex = signal(0);

	// Computed (Used in templates)
	public readonly currentQuestion = computed(() => {
		const questionGroup = this.questionGroup();

		const question = questionGroup.questions[this.currentQuestionIndex()];
		if (question) return question;

		throw new Error(`Question not found for index ${this.currentQuestionIndex()}`);
	});

	public readonly selectedAnswerOption = computed(() => {
		const question = this.currentQuestion();
		const questionGroup = this.questionGroup();
		const section = this.section();
		const selectorDelegate = this.getSelectedAnswerOptionSelector();

		return selectorDelegate(question.question_id, questionGroup.code, section.code);
	});

	// Actions
	private readonly setAnswerOptionDispatcher = dispatch(AssessmentActions.SetAnswerOption);

	// Injected services
	private readonly toNumberPipe = inject(ToNumberPipe);

	// Methods
	public nextQuestion(): void {
		const currentIndex = this.currentQuestionIndex();
		const questions = this.questionGroup().questions;

		if (currentIndex >= questions.length - 1) {
			this.currentQuestionIndex.set(0);
			this.continue.emit();
			return;
		}

		this.currentQuestionIndex.update((i) => i + 1);
	}

	public previousQuestion(): void {
		const currentIndex = this.currentQuestionIndex();
		const questions = this.questionGroup().questions;

		if (currentIndex <= 0) {
			this.currentQuestionIndex.set(questions.length - 1);
			this.back.emit();
			return;
		}

		this.currentQuestionIndex.update((i) => i - 1);
	}

	public setAnswerOption(answerOption: string): void {
		const answerOptionId = this.toNumberPipe.transform(answerOption);
		const questionId = this.currentQuestion().question_id;
		const questionGroupCode = this.questionGroup().code;
		const sectionCode = this.section().code;

		this.setAnswerOptionDispatcher(answerOptionId, questionId, questionGroupCode, sectionCode);
	}
}
