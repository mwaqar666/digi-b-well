import { makeEnvironmentProviders } from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";

import { routes } from "./routes";

import type { EnvironmentProviders } from "@angular/core";

export const provideAppRouter = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Router here
		provideRouter(routes, withComponentInputBinding()),
	]);
};
