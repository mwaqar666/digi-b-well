import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { Footer, Header } from "@/layout";

@Component({
	selector: "app-assessment-tool",
	imports: [RouterOutlet, Header, Footer],
	templateUrl: "./assessment-tool.html",
	styleUrl: "./assessment-tool.scss",
})
export class AssessmentTool {}
