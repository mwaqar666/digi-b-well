import { provideHttpClient, withInterceptors } from "@angular/common/http";

import { environment } from "@/environment";
import { API_BASE_URL, apiFormatInterceptor, baseUrlInterceptor, retryInterceptor } from "./interceptors";

import type { EnvironmentProviders, ValueProvider } from "@angular/core";

const baseUrlProvider: ValueProvider = { provide: API_BASE_URL, useValue: environment.apiUrl };
const httpClientProvider: EnvironmentProviders = provideHttpClient(withInterceptors([baseUrlInterceptor, retryInterceptor, apiFormatInterceptor]));

export const apiProviders = [baseUrlProvider, httpClientProvider];
