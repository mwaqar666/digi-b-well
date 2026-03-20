import { Component, input, InputSignal, output, OutputEmitterRef } from "@angular/core";

import { AnswerOptionPipe, QuestionTypePipe } from "@/pages/assessment-tool/pages/assessment-section/pipes";
import { AnswerOption, IQuestion, QuestionType } from "@/pages/assessment-tool/store";

@Component({
	selector: "app-question-box",
	templateUrl: "./question-box.html",
	styleUrl: "./question-box.scss",
	imports: [AnswerOptionPipe, QuestionTypePipe],
})
export class QuestionBoxComponent {
	public readonly question: InputSignal<IQuestion<QuestionType>> = input.required<IQuestion<QuestionType>>();
	public readonly questionIndex: InputSignal<number> = input.required<number>();
	public readonly questionCount: InputSignal<number> = input.required<number>();

	public readonly onAnswerSelected: OutputEmitterRef<AnswerOption> = output<AnswerOption>();

	public readonly answerOptions: AnswerOption[] = [AnswerOption.NotTrueAtAll, AnswerOption.RatherFalse, AnswerOption.SomewhatTrue, AnswerOption.True, AnswerOption.CompletelyTrue];
}
