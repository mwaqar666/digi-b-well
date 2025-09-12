import { NgOptimizedImage } from "@angular/common";
import { Component, input, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatIconModule } from "@angular/material/icon";
import { MatSidenavModule } from "@angular/material/sidenav";

import { FadeAnimation } from "@/styles/animations";
import { ScrollTrigger } from "@/styles/triggers";

import type { InputSignal, WritableSignal } from "@angular/core";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [MatIconModule, MatSidenavModule, MatCheckboxModule, FormsModule, MatButtonModule, NgOptimizedImage, FadeAnimation, ScrollTrigger],
})
export class Header {
	public showMenu: WritableSignal<boolean> = signal(false);

	public showHeaderLinks: InputSignal<boolean> = input(false);
}
