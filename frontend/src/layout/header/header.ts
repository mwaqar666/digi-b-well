import { NgOptimizedImage } from "@angular/common";
import { Component, input, signal } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";

import { FadeAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";

import type { InputSignal, WritableSignal } from "@angular/core";

@Component({
	selector: "app-header",
	templateUrl: "./header.html",
	styleUrl: "./header.scss",
	imports: [MatIconModule, FadeAnimation, InViewTrigger, NgOptimizedImage],
})
export class Header {
	public readonly showMenu: WritableSignal<boolean> = signal(false);

	public readonly showHeaderLinks: InputSignal<boolean> = input(false);
}
