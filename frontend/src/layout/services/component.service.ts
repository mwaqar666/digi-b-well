import { Injectable } from "@angular/core";

import type { OnDestroy } from "@angular/core";
import type { Subscription } from "rxjs";

@Injectable()
export class ComponentService implements OnDestroy {
	private readonly subscriptions: Subscription[] = [];

	public ngOnDestroy(): void {
		this.subscriptions.forEach((subscription: Subscription): void => subscription.unsubscribe());
	}

	public unsubscribeWhenDone(subscription: Subscription): void {
		this.subscriptions.push(subscription);
	}
}
