import { isPlatformServer } from "@angular/common";
import { inject, makeEnvironmentProviders, makeStateKey, PLATFORM_ID, provideAppInitializer, TransferState } from "@angular/core";
import { withNgxsReduxDevtoolsPlugin } from "@ngxs/devtools-plugin";
import { provideStore, Store } from "@ngxs/store";

import { environment } from "@/environment";
import { rootStates } from "./states";

import type { EnvironmentProviders } from "@angular/core";
import type { NgxsDevtoolsOptions } from "@ngxs/devtools-plugin";
import type { NgxsModuleOptions } from "@ngxs/store";

const NgxsStateKey = makeStateKey<Record<string, unknown>>("NgxsState");

export const provideAppStore = (): EnvironmentProviders => {
	const storeConfig: NgxsModuleOptions = {
		developmentMode: !environment.production,
	};

	const devToolsConfig: NgxsDevtoolsOptions = {
		disabled: environment.production,
		trace: !environment.production,
	};

	return makeEnvironmentProviders([
		// Register all the things provided by Store here
		provideStore([...rootStates], storeConfig, withNgxsReduxDevtoolsPlugin(devToolsConfig)),
		provideAppInitializer(() => {
			const store = inject(Store);
			const transferState = inject(TransferState);
			const platformId = inject(PLATFORM_ID);

			if (isPlatformServer(platformId)) {
				// Runs during SSG build right before serializing index.html
				transferState.onSerialize(NgxsStateKey, () => store.snapshot());
			} else if (transferState.hasKey(NgxsStateKey)) {
				// Runs on client before components mount: hydrates NGXS with loaded: true!
				const snapshot = transferState.get(NgxsStateKey, {});
				store.reset({ ...store.snapshot(), ...snapshot });
				transferState.remove(NgxsStateKey);
			}
		}),
	]);
};
