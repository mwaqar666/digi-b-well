import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
	selector: "app-assessment-result",
	templateUrl: "./assessment-result.html",
	styleUrl: "./assessment-result.scss",
	imports: [MatIconModule, RouterLink],
})
export class AssessmentResult {
	public quadrants: unknown[][] = Array.from<unknown[]>({ length: 4 }).fill(Array.from({ length: 25 }));
}
