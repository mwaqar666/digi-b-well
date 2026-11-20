import { provideHttpClient, withInterceptors } from "@angular/common/http";

import { API_BASE_URL, apiFormatInterceptor, baseUrlInterceptor } from "@/api/interceptors";
import { environment } from "@/environment";

import type { EnvironmentProviders, Provider, ValueProvider } from "@angular/core";

const baseUrlProvider: ValueProvider = { provide: API_BASE_URL, useValue: environment.apiUrl };
const httpClientProvider = provideHttpClient(withInterceptors([baseUrlInterceptor, apiFormatInterceptor]));

export const apiProviders: (Provider | EnvironmentProviders)[] = [baseUrlProvider, httpClientProvider];
