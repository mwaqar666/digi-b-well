import { Directive, inject, input } from "@angular/core";

import { NavigationService } from "@/router/services";

@Directive({
	selector: "[appBackNavigation]",
	exportAs: "backNavigation",
	host: {
		"(click)": "navigateBack()",
		"[attr.disabled]": "disabled()",
		"[attr.aria-disabled]": "disabled()",
	},
})
export class BackNavigation {
	private readonly navigation: NavigationService = inject(NavigationService);

	public readonly fallbackUrl = input<string>("/");

	protected disabled(): boolean {
		return !this.navigation.canGoBackward();
	}

	protected navigateBack(): void {
		this.navigation.backward(this.fallbackUrl());
	}
}
