import { makeEnvironmentProviders } from "@angular/core";
import { withNgxsReduxDevtoolsPlugin } from "@ngxs/devtools-plugin";
import { provideStore } from "@ngxs/store";

import { environment } from "@/environment";
import { apiStates } from "@/store/states";

import type { EnvironmentProviders } from "@angular/core";
import type { NgxsDevtoolsOptions } from "@ngxs/devtools-plugin";
import type { NgxsModuleOptions } from "@ngxs/store";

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
		provideStore([...apiStates], storeConfig, withNgxsReduxDevtoolsPlugin(devToolsConfig)),
	]);
};
