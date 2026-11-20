import { provideStore } from "@ngxs/store";

import { apiStates } from "@/api/store";
import { environment } from "@/environment";

import type { NgxsModuleOptions } from "@ngxs/store";

const storeConfig: NgxsModuleOptions = {
	developmentMode: !environment.production,
};

export const storeProvider = provideStore([...apiStates], storeConfig);
