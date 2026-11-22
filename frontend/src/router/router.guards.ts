import { inject } from "@angular/core";
import { RedirectCommand, Router } from "@angular/router";

import type { ActivatedRouteSnapshot, CanActivateFn, GuardResult, MaybeAsync } from "@angular/router";

export const requireRouteParam = (paramNames: string | string[], redirectTo = "/"): CanActivateFn => {
	const names: string[] = Array.isArray(paramNames) ? paramNames : [paramNames];

	return (route: ActivatedRouteSnapshot): MaybeAsync<GuardResult> => {
		const router = inject(Router);

		const allParamsExist = names.every((paramName) => {
			const paramValue = route.paramMap.get(paramName);

			return paramValue !== null && paramValue.trim().length > 0;
		}, true);

		return allParamsExist ? true : new RedirectCommand(router.parseUrl(redirectTo));
	};
};
