import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { dispatch } from "@ngxs/store";

import { SetFooterVisibility } from "@/store/states/layout";

import type { OnInit } from "@angular/core";

@Component({
	selector: "app-assessment",
	imports: [RouterOutlet],
	templateUrl: "./assessment.html",
	styleUrl: "./assessment.scss",
	host: {
		class: "flex flex-1 flex-col overflow-x-hidden",
	},
})
export default class Assessment implements OnInit {
	private readonly setFooterVisibility = dispatch(SetFooterVisibility);

	public ngOnInit(): void {
		this.setFooterVisibility(false);
	}
}
