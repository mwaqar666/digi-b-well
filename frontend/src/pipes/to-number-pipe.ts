import { Pipe, type PipeTransform } from "@angular/core";

@Pipe({ name: "appToNumber" })
export class ToNumberPipe implements PipeTransform {
	public transform(value: string): number {
		if (typeof value === "number" && Number.isFinite(value)) return value;

		if (typeof value === "string" && value.trim() !== "") {
			const parsed = Number(value);

			if (Number.isFinite(parsed)) return parsed;
		}

		throw new Error(`ToNumberPipe: Unable to cast "${value}" to a valid number.`);
	}
}
