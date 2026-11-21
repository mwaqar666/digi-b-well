import { inject } from "@angular/core";
import { RedirectCommand, Router } from "@angular/router";

import type { ActivatedRouteSnapshot, CanActivateFn, GuardResult, MaybeAsync } from "@angular/router";

export const requireRouteParam = (paramName: string, redirectTo = "/"): CanActivateFn => {
	return (route: ActivatedRouteSnapshot): MaybeAsync<GuardResult> => {
		const router = inject(Router);
		const paramValue = route.paramMap.get(paramName);

		const paramExists = !!paramValue && !!paramValue.trim();

		return paramExists ? true : new RedirectCommand(router.parseUrl(redirectTo));
	};
};
