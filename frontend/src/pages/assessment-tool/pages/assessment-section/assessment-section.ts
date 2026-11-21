import { Component, computed, effect, inject, input, signal, viewChild } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { MatIconModule } from "@angular/material/icon";
import { Router } from "@angular/router";
import { concat, defer, EMPTY, exhaustMap, filter, map, Subject, switchMap, take, tap } from "rxjs";

import { AnimationGroup, AnimationSequence, RevealAnimation, RevealDirection, ScaleAnimation, SlideAnimation, SlideDirection } from "@/animations/animations";
import { QuestionBoxComponent } from "@/pages/assessment-tool/components";
import { AssessmentService } from "@/pages/assessment-tool/services";

import type { Signal, WritableSignal } from "@angular/core";
import type { Observable } from "rxjs";

import type { IAnimation, TAnimationDirection } from "@/animations/types";
import type { AnswerOption } from "@/pages/assessment-tool/store";
import type { IQuestionGroup, ISection } from "@/pages/assessment-tool/store";
import type { Nullable, Optional } from "@/types";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [QuestionBoxComponent, MatIconModule, AnimationGroup, AnimationSequence, RevealAnimation, ScaleAnimation, SlideAnimation],
})
export default class AssessmentSection {
	private readonly router: Router = inject(Router);
	private readonly assessmentService: AssessmentService = inject(AssessmentService);

	public readonly slideDirection = SlideDirection;
	public readonly revealDirection = RevealDirection;

	public readonly section = input<Nullable<ISection>>(null);

	public readonly questionIndex: WritableSignal<number> = signal<number>(0);
	public readonly questionGroupIndex: WritableSignal<number> = signal<number>(0);
	public readonly sectionId: WritableSignal<string> = signal<string>("");
	public readonly sectionTitle: WritableSignal<string> = signal<string>("");
	public readonly questionGroups: WritableSignal<IQuestionGroup[]> = signal<IQuestionGroup[]>([]);
	public readonly questionAnswers: Signal<Record<string, AnswerOption>> = this.assessmentService.getQuestionAnswers();

	public readonly questionNumber: Signal<number> = computed(() => this.questionIndex() + 1);
	public readonly isFirstQuestion: Signal<boolean> = computed(() => this.assessmentService.checkIfIsFirstQuestion(this.sectionId(), this.questionGroupIndex(), this.questionIndex()));
	public readonly isLastQuestion: Signal<boolean> = computed(() =>
		this.assessmentService.checkIfIsLastQuestion(this.sectionId(), this.questionGroupIndex(), this.questionIndex(), this.questionGroups()),
	);
	public readonly sectionProgress: Signal<number> = computed(() => this.assessmentService.calculateSectionProgress(this.questionGroups(), this.questionGroupIndex(), this.questionIndex()));

	private readonly sectionTitleAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("sectionTitleAnimation");
	private readonly questionGroupTitleAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("questionGroupTitleAnimation");
	private readonly questionAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("questionAnimation");

	private readonly navigationQueue = new Subject<1 | -1>();

	public constructor() {
		this.handleSectionChange();
		this.initializeNavigationQueue();
	}

	public onAnswerSelected(answer: AnswerOption): void {
		const currentGroup = this.questionGroups().at(this.questionGroupIndex());
		if (!currentGroup) return;

		const currentQuestion = currentGroup.questionGroupQuestions.at(this.questionIndex());
		if (!currentQuestion) return;

		this.assessmentService.setQuestionAnswer(currentQuestion.questionId, answer);

		this.navigateToQuestion(1);
	}

	public navigateToQuestion(delta: 1 | -1): void {
		this.navigationQueue.next(delta);
	}

	private handleSectionChange(): void {
		effect(() => this.resetSection(this.section()));

		effect(() => {
			this.sectionTitle();
			this.animateSectionTitle("forward")
				.pipe(
					switchMap(() => this.animateQuestionGroupTitle("forward")),
					switchMap(() => this.animateQuestion("forward")),
				)
				.subscribe();
		});
	}

	private initializeNavigationQueue(): void {
		this.navigationQueue
			.pipe(
				exhaustMap((delta: 1 | -1) => {
					return this.animateQuestion("backward").pipe(
						map(() => this.questionGroups().at(this.questionGroupIndex())),
						filter((currentGroup): currentGroup is IQuestionGroup => !!currentGroup),
						switchMap((currentGroup) => {
							// Check if we can move within the current question group
							const canMoveWithinGroup = delta === 1 ? this.questionIndex() < currentGroup.questionGroupQuestions.length - 1 : this.questionIndex() > 0;
							if (canMoveWithinGroup) return this.moveToQuestion(delta);

							// Check if we are at the boundary of the current section
							const isAtSectionBoundary = delta === 1 ? this.questionGroupIndex() === this.questionGroups().length - 1 : this.questionGroupIndex() === 0;
							if (isAtSectionBoundary) return this.moveToSection(delta);

							// Cross-group movement within the same section
							return this.moveToQuestionGroup(delta);
						}),
					);
				}),
			)
			.subscribe();
	}

	private moveToQuestion(delta: 1 | -1): Observable<void> {
		this.questionIndex.update((index) => index + delta);
		return this.animateQuestion("forward");
	}

	private moveToSection(delta: 1 | -1): Observable<void> {
		return concat(
			defer(() => this.animateQuestionGroupTitle("backward")),
			defer(() => this.animateSectionTitle("backward")).pipe(tap(() => this.navigateToSection(delta))),
		);
	}

	private moveToQuestionGroup(delta: 1 | -1): Observable<void> {
		return concat(
			defer(() => this.animateQuestionGroupTitle("backward")).pipe(
				tap(() => {
					this.questionGroupIndex.update((index) => index + delta);

					if (delta === 1) this.questionIndex.set(0);
					else {
						const previousGroup = this.questionGroups().at(this.questionGroupIndex() - 1);
						if (!previousGroup) throw new Error("Previous section not found!");

						this.questionIndex.set(previousGroup.questionGroupQuestions.length - 1);
					}
				}),
			),
			defer(() => this.animateQuestionGroupTitle("forward")),
			defer(() => this.animateQuestion("forward")),
		);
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
		const assessmentSections = this.assessmentService.getCurrentSections();
		const sectionIndex = assessmentSections.findIndex((section) => section.sectionId === this.sectionId());
		const newSection = assessmentSections[sectionIndex + delta];

		this.router.navigate(newSection ? ["/assessment-tool/section", newSection.sectionId] : ["/assessment-tool/result"]);
	}

	private animateQuestion(direction: TAnimationDirection): Observable<void> {
		return this.animate(this.questionAnimation(), direction);
	}

	private animateSectionTitle(direction: TAnimationDirection): Observable<void> {
		return this.animate(this.sectionTitleAnimation(), direction);
	}

	private animateQuestionGroupTitle(direction: TAnimationDirection): Observable<void> {
		return this.animate(this.questionGroupTitleAnimation(), direction);
	}

	private animate(animation: Optional<IAnimation>, direction: TAnimationDirection): Observable<void> {
		if (!animation) return EMPTY;

		const onFinish = outputToObservable(animation.animationFinish).pipe(take(1));
		direction === "forward" ? animation.animateForward() : animation.animateBackward();
		return onFinish;
	}
}
