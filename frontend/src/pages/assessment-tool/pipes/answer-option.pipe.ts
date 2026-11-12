import { Pipe } from "@angular/core";

import { AnswerOption } from "@/pages/assessment-tool/store";

import type { PipeTransform } from "@angular/core";

@Pipe({ name: "answerOption" })
export class AnswerOptionPipe implements PipeTransform {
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
