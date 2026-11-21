import { Directive, inject } from "@angular/core";

import { NavigationService } from "@/router/services";

@Directive({
	selector: "[appForwardNavigation]",
	exportAs: "forwardNavigation",
	host: {
		"(click)": "navigateForward()",
		"[attr.disabled]": "disabled()",
		"[attr.aria-disabled]": "disabled()",
	},
})
export class ForwardNavigation {
	private readonly navigation: NavigationService = inject(NavigationService);

	protected disabled(): boolean {
		return !this.navigation.canGoForward();
	}

	protected navigateForward(): void {
		this.navigation.forward();
	}
}
