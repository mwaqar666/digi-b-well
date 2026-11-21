import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";

@Component({
	selector: "app-assessment-tool",
	imports: [RouterOutlet, Header, Footer],
	templateUrl: "./assessment-tool.html",
	styleUrl: "./assessment-tool.scss",
})
export default class AssessmentTool {}
