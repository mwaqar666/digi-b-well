import { Component, effect, inject, OnInit, Signal, signal, viewChild, WritableSignal } from "@angular/core";
import { outputToObservable } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { MatSliderModule } from "@angular/material/slider";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { EMPTY, map, Observable, take } from "rxjs";

import { AnimationGroup, AnimationSequence, FadeAnimation, PauseAnimation, RevealAnimation, ScaleAnimation, SlideAnimation } from "@/animations/animations";
import { QuestionBoxComponent } from "@/pages/assessment-tool/pages/assessment-section/components";
import { AssessmentData, QuestionType } from "@/pages/assessment-tool/store";

import type { IAnimation } from "@/animations/types";
import type { IQuestion, ISection } from "@/pages/assessment-tool/store";
import type { Nullable, Optional } from "@/types";

@Component({
	selector: "app-assessment-section",
	templateUrl: "./assessment-section.html",
	styleUrl: "./assessment-section.scss",
	imports: [QuestionBoxComponent, MatIconModule, FormsModule, MatSliderModule, AnimationGroup, AnimationSequence, FadeAnimation, PauseAnimation, RevealAnimation, ScaleAnimation, SlideAnimation],
})
export class AssessmentSection implements OnInit {
	public questionIndex: WritableSignal<number> = signal<number>(0);

	public sectionId: WritableSignal<string> = signal<string>("");
	public sectionTitle: WritableSignal<string> = signal<string>("");
	public sectionDemandQuestions: WritableSignal<IQuestion<QuestionType>[]> = signal<IQuestion<QuestionType>[]>([]);
	public sectionResourceQuestions: WritableSignal<IQuestion<QuestionType>[]> = signal<IQuestion<QuestionType>[]>([]);

	public readonly router: Router = inject(Router);
	public readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

	public readonly titleAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("titleAnimation");
	public readonly questionAnimation: Signal<Optional<IAnimation>> = viewChild<IAnimation>("questionAnimation");

	public get questionNumber(): number {
		return this.questionIndex() + 1;
	}

	public constructor() {
		this.runAnimationOnSectionChanges();
	}

	public ngOnInit(): void {
		this.observeSectionNavigation();
	}

	public nextQuestion(): void {
		this.hideQuestions().subscribe(() => {
			if (this.questionIndex() === this.sectionDemandQuestions().length - 1) {
				this.hideTitle().subscribe(() => this.navigateToSection(1));
				return;
			}

			this.questionIndex.update((index) => ++index);
			this.showQuestions();
		});
	}

	public previousQuestion(): void {
		this.hideQuestions().subscribe(() => {
			if (this.questionIndex() === 0) {
				this.hideTitle().subscribe(() => this.navigateToSection(-1));
				return;
			}

			this.questionIndex.update((index) => --index);
			this.showQuestions();
		});
	}

	private showQuestions(): Observable<void> {
		const questionAnimation = this.questionAnimation();
		if (!questionAnimation) return EMPTY;

		const onShow = outputToObservable(questionAnimation.onAnimationFinish).pipe(take(1));
		questionAnimation.animateForward();
		return onShow;
	}

	private hideQuestions(): Observable<void> {
		const questionAnimation = this.questionAnimation();
		if (!questionAnimation) return EMPTY;

		const onHide = outputToObservable(questionAnimation.onAnimationFinish).pipe(take(1));
		questionAnimation.animateBackward();
		return onHide;
	}

	private showTitle(): Observable<void> {
		const titleAnimation = this.titleAnimation();
		if (!titleAnimation) return EMPTY;

		const onShow = outputToObservable(titleAnimation.onAnimationFinish).pipe(take(1));
		titleAnimation.animateForward();
		return onShow;
	}

	private hideTitle(): Observable<void> {
		const titleAnimation = this.titleAnimation();
		if (!titleAnimation) return EMPTY;

		const onHide = outputToObservable(titleAnimation.onAnimationFinish).pipe(take(1));
		titleAnimation.animateBackward();
		return onHide;
	}

	private navigateToSection(delta: -1 | 1): void {
		const sectionIndex = AssessmentData.findIndex((s) => s.sectionId === this.sectionId());

		const newSection = AssessmentData[sectionIndex + delta];
		if (!newSection) return;

		this.router.navigate(["/assessment-tool/section", newSection.sectionId]);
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
		this.sectionId.set(section.sectionId);
		this.sectionTitle.set(section.sectionTitle);
		this.sectionDemandQuestions.set(section.sectionQuestionGroups[QuestionType.DemandQuestion]);
		this.sectionResourceQuestions.set(section.sectionQuestionGroups[QuestionType.ResourceQuestion]);
	}

	private runAnimationOnSectionChanges(): void {
		effect(() => {
			this.sectionTitle();

			this.showTitle().subscribe(() => this.showQuestions());
		});
	}
}
