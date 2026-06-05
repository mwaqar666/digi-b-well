import { Component, input, output } from "@angular/core";

import { AnswerOptionPipe } from "@/pages/assessment-tool/pipes";
import { AnswerOption } from "@/pages/assessment-tool/store";

import type { InputSignal, OutputEmitterRef } from "@angular/core";

import type { IQuestion } from "@/pages/assessment-tool/store";
import type { Optional } from "@/types";

@Component({
	selector: "app-question-box",
	templateUrl: "./question-box.html",
	styleUrl: "./question-box.scss",
	imports: [AnswerOptionPipe],
})
export class QuestionBoxComponent {
	public readonly question: InputSignal<IQuestion> = input.required<IQuestion>();
	public readonly questionIndex: InputSignal<number> = input.required<number>();
	public readonly questionCount: InputSignal<number> = input.required<number>();
	public readonly selectedAnswer: InputSignal<Optional<AnswerOption>> = input<Optional<AnswerOption>>();

	public readonly answerSelected: OutputEmitterRef<AnswerOption> = output<AnswerOption>();

	public readonly answerOptions: AnswerOption[] = [AnswerOption.NotTrueAtAll, AnswerOption.RatherFalse, AnswerOption.SomewhatTrue, AnswerOption.True, AnswerOption.CompletelyTrue];
}
