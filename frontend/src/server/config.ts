import { mergeApplicationConfig } from "@angular/core";
import { provideServerRendering, withRoutes } from "@angular/ssr";

import { rootConfig } from "@/root";
import { routes } from "./routes";

import type { ApplicationConfig } from "@angular/core";

const serverConfig: ApplicationConfig = {
	providers: [provideServerRendering(withRoutes(routes))],
};

export const config = mergeApplicationConfig(rootConfig, serverConfig);
