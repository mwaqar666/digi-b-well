import { provideRouter, withComponentInputBinding } from "@angular/router";

import { routes } from "./routes";

export const routerProvider = provideRouter(routes, withComponentInputBinding());
