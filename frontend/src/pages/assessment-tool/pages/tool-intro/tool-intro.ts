import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
	selector: "app-tool-intro",
	templateUrl: "./tool-intro.html",
	styleUrl: "./tool-intro.scss",
	imports: [MatIconModule, RouterLink],
})
export class ToolIntro {}
