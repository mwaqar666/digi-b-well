import { Pipe } from "@angular/core";

import { AnswerOption } from "@/assessment/store";
import { AnswerOptionFeature } from "@/store/states/answer-option";

import type { PipeTransform } from "@angular/core";

@Pipe({ name: "answerOption" })
export class AnswerOptionPipe implements PipeTransform {
	public answerOptionState = AnswerOptionFeature.state();

	public transform(value: AnswerOption): string {
		switch (value) {
			case AnswerOption.NotTrueAtAll:
				return "Not true at all";

			case AnswerOption.RatherFalse:
				return "Rather false";

			case AnswerOption.SomewhatTrue:
				return "Somewhat true";

			case AnswerOption.True:
				return "True";

			case AnswerOption.CompletelyTrue:
				return "Completely true";
		}
	}
}
