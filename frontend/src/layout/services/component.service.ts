import { Service } from "@angular/core";

import type { OnDestroy } from "@angular/core";
import type { Subscription } from "rxjs";

import type { Optional } from "@/types";

@Service()
export class ComponentService implements OnDestroy {
	private readonly subscriptions: Subscription[] = [];

	public ngOnDestroy(): void {
		while (this.subscriptions.length > 0) {
			const subscription: Optional<Subscription> = this.subscriptions.pop();
			if (!subscription) return;

			subscription.unsubscribe();
		}
	}

	public unsubscribeWhenDone(subscription: Subscription): void {
		this.subscriptions.push(subscription);
	}
}
