import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { Header } from "@/layout";

@Component({
	selector: "app-assessment-tool",
	imports: [Header, RouterOutlet],
	templateUrl: "./assessment-tool.html",
	styleUrl: "./assessment-tool.scss",
})
export class AssessmentTool {}
