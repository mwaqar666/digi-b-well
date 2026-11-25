import { Location } from "@angular/common";
import { Directive, inject } from "@angular/core";

@Directive({
	selector: "[appBackwardNavigation]",
	exportAs: "backwardNavigation",
	host: {
		"(click)": "navigateBackward()",
	},
})
export class BackwardNavigation {
	private readonly location: Location = inject(Location);

	protected navigateBackward(): void {
		this.location.back();
	}
}
