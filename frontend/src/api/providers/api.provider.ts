import { provideHttpClient, withInterceptors } from "@angular/common/http";

import { API_BASE_URL, apiFormatInterceptor, baseUrlInterceptor, retryInterceptor } from "@/api/interceptors";
import { environment } from "@/environment";

import type { EnvironmentProviders, ValueProvider } from "@angular/core";

const baseUrlProvider: ValueProvider = { provide: API_BASE_URL, useValue: environment.apiUrl };
const httpClientProvider: EnvironmentProviders = provideHttpClient(withInterceptors([baseUrlInterceptor, retryInterceptor, apiFormatInterceptor]));

export const apiProviders = [baseUrlProvider, httpClientProvider];
