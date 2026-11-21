import { Location } from "@angular/common";
import { computed, inject, Service, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { NavigationStart } from "@angular/router";

import type { Signal, WritableSignal } from "@angular/core";
import type { NavigationExtras } from "@angular/router";

import type { Nullable, Optional } from "@/types";

interface HistoryState {
	entries: string[];
	index: number;
}

@Service()
export class NavigationService {
	private readonly router: Router = inject(Router);
	private readonly location: Location = inject(Location);

	private readonly state: WritableSignal<HistoryState> = signal<HistoryState>({ entries: [], index: -1 });
	private readonly lastTrigger: WritableSignal<NavigationStart["navigationTrigger"]> = signal<NavigationStart["navigationTrigger"]>("imperative");

	public readonly canGoBackward: Signal<boolean> = computed(() => {
		const { index } = this.state();
		return index > 0;
	});

	public readonly canGoForward: Signal<boolean> = computed(() => {
		const { entries, index } = this.state();
		return index >= 0 && index < entries.length - 1;
	});

	public readonly previousUrl: Signal<Nullable<Optional<string>>> = computed(() => {
		const { entries, index } = this.state();
		return index > 0 ? entries[index - 1] : null;
	});

	public readonly nextUrl: Signal<Nullable<Optional<string>>> = computed(() => {
		const { entries, index } = this.state();
		return index >= 0 && index < entries.length - 1 ? entries[index + 1] : null;
	});

	public constructor() {
		this.listenForRouterEvents();
	}

	public backward(fallbackUrl: string): void;
	public backward(fallbackUrl: string, extras: NavigationExtras): void;
	public backward(fallbackUrl = "/", extras?: NavigationExtras): void {
		if (this.canGoBackward()) {
			this.location.back();
			return;
		}

		this.router.navigate([fallbackUrl], extras);
	}

	public forward(): void {
		if (this.canGoForward()) {
			this.location.forward();
		}
	}

	private listenForRouterEvents(): void {
		this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
			if (event instanceof NavigationStart) {
				this.lastTrigger.set(event.navigationTrigger);
				return;
			}

			if (event instanceof NavigationEnd) {
				const url = event.urlAfterRedirects;

				this.state.update(({ entries, index }) => {
					// 1. Browser Back/Forward or our back()/forward() calls
					if (this.lastTrigger() === "popstate") {
						// Check backward entries first (handles 1-step and multi-step back jumps)
						const backIndex = entries.lastIndexOf(url, Math.max(0, index - 1));
						if (index > 0 && backIndex !== -1) return { entries, index: backIndex };

						// Check forward entries (handles 1-step and multi-step forward jumps)
						const forwardIndex = entries.indexOf(url, index + 1);
						if (forwardIndex !== -1) return { entries, index: forwardIndex };
					}

					// 2. Ignore duplicate consecutive navigation to the same URL
					if (entries[index] === url) return { entries, index };

					// 3. New forward navigation: discard abandoned forward branch & append
					const nextEntries = [...entries.slice(0, index + 1), url];
					return { entries: nextEntries, index: nextEntries.length - 1 };
				});
			}
		});
	}
}
