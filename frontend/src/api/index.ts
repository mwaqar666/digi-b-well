import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { makeEnvironmentProviders, provideAppInitializer } from "@angular/core";
import { dispatch } from "@ngxs/store";

import { environment } from "@/environment";
import { ApiBaseUrlInjectionToken, apiFormatInterceptor, baseUrlInterceptor, retryInterceptor } from "./interceptors";
import { AnswerOptionActions, LanguageActions, ParticipantTypeActions } from "./store";

import type { EnvironmentProviders } from "@angular/core";

export const provideApi = (): EnvironmentProviders => {
	return makeEnvironmentProviders([
		// Register all the things provided by Apis here
		{ provide: ApiBaseUrlInjectionToken, useValue: environment.apiUrl },
		provideAppInitializer(() => {
			const fetchLanguages = dispatch(LanguageActions.FetchAll);
			const fetchParticipantTypes = dispatch(ParticipantTypeActions.FetchAll);
			const fetchAnswerOptions = dispatch(AnswerOptionActions.FetchAll);

			fetchLanguages();
			fetchParticipantTypes();
			fetchAnswerOptions();
		}),
		provideHttpClient(
			withInterceptors([
				// Register Api interceptors here
				baseUrlInterceptor,
				retryInterceptor,
				apiFormatInterceptor,
			]),
		),
	]);
};
