import { Service } from "@angular/core";
import { Action, Selector, State, StateToken } from "@ngxs/store";

import type { StateContext } from "@ngxs/store";

export interface LayoutStateModel {
	footer: boolean;
}

const LayoutStateToken = new StateToken<LayoutStateModel>("layout");

const ActionScope = "[Layout]";

export class SetFooterVisibility {
	public static readonly type = `${ActionScope} Set Footer Visibility`;

	public constructor(public readonly show: boolean) {}
}

@State({
	name: LayoutStateToken,
	defaults: {
		footer: false,
	},
})
@Service({ autoProvided: false })
export class LayoutState {
	@Selector([LayoutStateToken])
	public static footerVisibility(state: LayoutStateModel): boolean {
		return state.footer;
	}

	@Action(SetFooterVisibility, { cancelUncompleted: true })
	public setFooterVisibility(context: StateContext<LayoutStateModel>, action: SetFooterVisibility): void {
		context.patchState({ footer: action.show });
	}
}
