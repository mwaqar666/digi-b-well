import { Component, computed, effect, inject, OnInit, Signal, signal, viewChild, WritableSignal } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { MatIconModule } from "@angular/material/icon";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { concat, defer, EMPTY, filter, map, Observable, switchMap, take, tap } from "rxjs";

import { AnimationGroup, AnimationSequence, RevealAnimation, RevealDirection, ScaleAnimation, SlideAnimation } from "@/animations/animations";
import { QuestionBoxComponent } from "@/pages/assessment-tool/components";
import { AssessmentService, ScoringService } from "@/pages/assessment-tool/services";
import { AnswerOption, AssessmentData } from "@/pages/assessment-tool/store";

import type { IAnimation } from "@/animations/types";
import type { IQuestionGroup, ISection } from "@/pages/assessment-tool/store";
import type { Nullable, Optional } from "@/types";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [QuestionBoxComponent, MatIconModule, AnimationGroup, AnimationSequence, RevealAnimation, ScaleAnimation, SlideAnimation],
})
export class AssessmentSection implements OnInit {
	private readonly router = inject(Router);
	private readonly activatedRoute = inject(ActivatedRoute);
	private readonly scoringService = inject(ScoringService);
	private readonly assessmentService = inject(AssessmentService);

	public readonly questionIndex: WritableSignal<number> = signal<number>(0);
	public readonly questionGroupIndex: WritableSignal<number> = signal<number>(0);
	public readonly questionNumber: Signal<number> = computed(() => this.questionIndex() + 1);

	public readonly questionRevealDirection = signal<RevealDirection>("bottom-right");

	public readonly sectionId: WritableSignal<string> = signal<string>("");
	public readonly sectionTitle: WritableSignal<string> = signal<string>("");
	public readonly questionGroups: WritableSignal<IQuestionGroup[]> = signal<IQuestionGroup[]>([]);
	public readonly questionAnswers = this.assessmentService.questionAnswers;

	public readonly isFirstQuestion: Signal<boolean> = computed(() => {
		const sectionId = this.sectionId();
		const questionIndex = this.questionIndex();
		const questionGroupIndex = this.questionGroupIndex();

		return this.assessmentService.checkIfIsFirstQuestion(sectionId, questionGroupIndex, questionIndex);
	});

	public readonly isLastQuestion: Signal<boolean> = computed(() => {
		const sectionId = this.sectionId();
		const questionIndex = this.questionIndex();
		const questionGroupIndex = this.questionGroupIndex();
		const questionGroups = this.questionGroups();

		return this.assessmentService.checkIfIsLastQuestion(sectionId, questionGroupIndex, questionIndex, questionGroups);
	});

	public readonly sectionProgress: Signal<number> = computed(() => {
		const questionGroups = this.questionGroups();
		const currentGroupIndex = this.questionGroupIndex();
		const currentQuestionIndex = this.questionIndex();

		return this.assessmentService.calculateSectionProgress(questionGroups, currentGroupIndex, currentQuestionIndex);
	});

	public readonly questionGroupScores: Signal<Record<string, number>> = computed(() => {
		const questionGroups = this.questionGroups();
		const questionAnswers = this.questionAnswers();

		return this.assessmentService.calculateSectionScore(questionGroups, questionAnswers);
	});

	private readonly sectionTitleAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("sectionTitleAnimation");
	private readonly questionGroupTitleAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("questionGroupTitleAnimation");
	private readonly questionAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("questionAnimation");

	public constructor() {
		this.animateOnSectionChange();
	}

	public ngOnInit(): void {
		this.observeSectionNavigation();
	}

	public onAnswerSelected(answer: AnswerOption): void {
		const currentGroup = this.questionGroups().at(this.questionGroupIndex());
		if (!currentGroup) return;

		const currentQuestion = currentGroup.questionGroupQuestions.at(this.questionIndex());
		if (!currentQuestion) return;

		this.questionAnswers.update((answers) => ({
			...answers,
			[currentQuestion.questionId]: answer,
		}));

		this.nextQuestion();
	}

	public nextQuestion(): void {
		const questionIndex = this.questionIndex();
		const questionGroupIndex = this.questionGroupIndex();
		const questionGroups = this.questionGroups();

		this.hideQuestion()
			.pipe(
				tap(() => this.setRandomQuestionRevealDirection()),
				map(() => questionGroups.at(questionGroupIndex)),
				filter((currentGroup): currentGroup is IQuestionGroup => !!currentGroup),
				switchMap((currentGroup) => {
					// If there are more questions to go forward to in the current question group
					if (questionIndex < currentGroup.questionGroupQuestions.length - 1) {
						this.questionIndex.update((index) => ++index);
						return this.showQuestion();
					}

					// If we are at the last question group and there are no more questions to go forward to
					if (questionGroupIndex === questionGroups.length - 1) {
						return concat(
							defer(() => this.hideQuestionGroupTitle()),
							defer(() => this.hideSectionTitle()).pipe(tap(() => this.navigateToSection(1))),
						);
					}

					// If there are more question groups to go forward to
					return concat(
						defer(() => this.hideQuestionGroupTitle()).pipe(
							tap(() => {
								this.questionGroupIndex.update((index) => ++index);
								this.questionIndex.set(0);
							}),
						),
						defer(() => this.showQuestionGroupTitle()),
						defer(() => this.showQuestion()),
					);
				}),
			)
			.subscribe();
	}

	public previousQuestion(): void {
		const questionIndex = this.questionIndex();
		const questionGroupIndex = this.questionGroupIndex();
		const questionGroups = this.questionGroups();

		this.hideQuestion()
			.pipe(
				tap(() => this.setRandomQuestionRevealDirection()),
				switchMap(() => {
					// If there are more questions to go back to in the current question group
					if (questionIndex > 0) {
						this.questionIndex.update((index) => --index);
						return this.showQuestion();
					}

					// If we are at the first question group and there are no more questions to go back to
					if (questionGroupIndex === 0) {
						return concat(
							defer(() => this.hideQuestionGroupTitle()),
							defer(() => this.hideSectionTitle()).pipe(tap(() => this.navigateToSection(-1))),
						);
					}

					// If there are more question groups to go back to
					return concat(
						defer(() => this.hideQuestionGroupTitle()).pipe(
							tap(() => {
								this.questionGroupIndex.update((index) => --index);
								const previousGroup = questionGroups.at(questionGroupIndex - 1);
								if (!previousGroup) return;
								this.questionIndex.set(previousGroup.questionGroupQuestions.length - 1);
							}),
						),
						defer(() => this.showQuestionGroupTitle()),
						defer(() => this.showQuestion()),
					);
				}),
			)
			.subscribe();
	}

	private animateOnSectionChange(): void {
		effect(() => {
			this.sectionTitle();
			this.showSectionTitle()
				.pipe(
					switchMap(() => this.showQuestionGroupTitle()),
					switchMap(() => this.showQuestion()),
				)
				.subscribe();
		});
	}

	private observeSectionNavigation(): void {
		this.activatedRoute.params
			.pipe(
				map((params: Params) => AssessmentData.find((section) => section.sectionId === params["sectionId"]) ?? null),
				map((section: Nullable<ISection>) => this.resetSection(section)),
			)
			.subscribe();
	}

	private resetSection(section: Nullable<ISection>): void {
		if (!section) return;

		this.questionIndex.set(0);
		this.questionGroupIndex.set(0);
		this.sectionId.set(section.sectionId);
		this.sectionTitle.set(section.sectionTitle);
		this.questionGroups.set(section.sectionQuestionGroups);
	}

	private navigateToSection(delta: -1 | 1): void {
		const questionAnswers = this.questionAnswers();
		const sectionIndex = AssessmentData.findIndex((section) => section.sectionId === this.sectionId());

		const newSection = AssessmentData[sectionIndex + delta];
		if (newSection) {
			this.router.navigate(["/assessment-tool/section", newSection.sectionId]);
			return;
		}

		const allGroups = AssessmentData.flatMap((section) => section.sectionQuestionGroups);
		const finalScores = this.assessmentService.calculateSectionScore(allGroups, questionAnswers);
		this.scoringService.scores.set(finalScores);
		this.router.navigate(["/assessment-tool/result"]);
	}

	private setRandomQuestionRevealDirection(): void {
		this.questionRevealDirection.set(this.assessmentService.getRandomQuestionRevealDirection());
	}

	private showQuestion(): Observable<void> {
		return this.animate(this.questionAnimation(), "forward");
	}

	private hideQuestion(): Observable<void> {
		return this.animate(this.questionAnimation(), "backward");
	}

	private showSectionTitle(): Observable<void> {
		return this.animate(this.sectionTitleAnimation(), "forward");
	}

	private hideSectionTitle(): Observable<void> {
		return this.animate(this.sectionTitleAnimation(), "backward");
	}

	private showQuestionGroupTitle(): Observable<void> {
		return this.animate(this.questionGroupTitleAnimation(), "forward");
	}

	private hideQuestionGroupTitle(): Observable<void> {
		return this.animate(this.questionGroupTitleAnimation(), "backward");
	}

	private animate(animation: Optional<IAnimation>, direction: "forward" | "backward"): Observable<void> {
		if (!animation) return EMPTY;

		const onFinish = outputToObservable(animation.onAnimationFinish).pipe(take(1));
		direction === "forward" ? animation.animateForward() : animation.animateBackward();
		return onFinish;
	}
}
