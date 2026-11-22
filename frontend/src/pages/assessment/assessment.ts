import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

// import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";

@Component({
	selector: "app-assessment",
	// imports: [RouterOutlet, Header, Footer],
	imports: [RouterOutlet, Header],
	templateUrl: "./assessment.html",
	styleUrl: "./assessment.scss",
})
export default class Assessment {}
