import { withNgxsReduxDevtoolsPlugin } from "@ngxs/devtools-plugin";
import { provideStore } from "@ngxs/store";

import { apiStates } from "@/api/store";
import { environment } from "@/environment";

import type { NgxsDevtoolsOptions } from "@ngxs/devtools-plugin";
import type { NgxsModuleOptions } from "@ngxs/store";

const storeConfig: NgxsModuleOptions = {
	developmentMode: !environment.production,
};

const ngxsDevToolsConfig: NgxsDevtoolsOptions = {
	disabled: environment.production,
	trace: !environment.production,
};

export const storeProvider = provideStore([...apiStates], storeConfig, withNgxsReduxDevtoolsPlugin(ngxsDevToolsConfig));
