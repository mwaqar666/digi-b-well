import { NgOptimizedImage } from "@angular/common";
import { Component, input } from "@angular/core";

import { AnimationGroup, FadeAnimation, SlideAnimation } from "@/animations/animations";
import { InViewTrigger } from "@/animations/triggers";

import type { InputSignal } from "@angular/core";

interface IProjectPartner {
	readonly src: string;
	readonly alt: string;
	readonly width: number;
	readonly height: number;
}

interface IProjectPartnerWithId extends IProjectPartner {
	readonly index: number;
}

const Partners: readonly IProjectPartner[] = [
	{ src: "images/project-partners/logo-primorje-gorski-kotar-county.webp", alt: "Primorje-Gorski Kotar County", width: 199, height: 90 },
	{ src: "images/project-partners/logo-technical-university-ilmenau.webp", alt: "Technische Universität Ilmenau", width: 199, height: 67 },
	{ src: "images/project-partners/logo-chamber-of-commerce-and-industry-of-slovenia.webp", alt: "Chamber of Commerce and Industry of Slovenia", width: 199, height: 166 },
	{ src: "images/project-partners/logo-alma-mater-studiorum-university-of-bologna.webp", alt: "Alma Mater Studiorum - Università di Bologna", width: 199, height: 147 },
	{ src: "images/project-partners/logo-pannon-business-network-association.webp", alt: "Pannon Business Network Association", width: 198, height: 106 },
	{ src: "images/project-partners/logo-regional-development-agency-in-bielsko-biała.webp", alt: "Regional Development Agency in Bielsko-Biała", width: 197, height: 71 },
	{ src: "images/project-partners/logo-bwcon.webp", alt: "bwcon", width: 198, height: 77 },
	{ src: "images/project-partners/logo-university-of-economics-in-bratislava.webp", alt: "University of Economics in Bratislava", width: 199, height: 181 },
	{ src: "images/project-partners/logo-city-lucenec.webp", alt: "City of Lučenec", width: 199, height: 112 },
];

@Component({
	selector: "app-project-partners",
	templateUrl: "./project-partners.html",
	styleUrl: "./project-partners.scss",
	imports: [NgOptimizedImage, SlideAnimation, FadeAnimation, AnimationGroup, InViewTrigger],
})
export class ProjectPartners {
	public readonly scrollSpeedSeconds: InputSignal<number> = input<number>(30);

	public readonly partners: readonly IProjectPartnerWithId[] = Partners.concat(Partners).map((partner, index) => ({ ...partner, index: index + 1 }));
}
