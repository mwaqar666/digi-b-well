import { Pipe } from "@angular/core";

import { QuestionType } from "@/pages/assessment-tool/store";

import type { PipeTransform } from "@angular/core";

@Pipe({
	name: "questionType",
})
export class QuestionTypePipe implements PipeTransform {
	public transform(value: QuestionType): string {
		switch (value) {
			case QuestionType.DemandQuestion:
				return "Digital Demand";

			case QuestionType.ResourceQuestion:
				return "Digital Resource";
		}
	}
}
