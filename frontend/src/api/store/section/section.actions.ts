const ActionScope = "[Section API]";

class FetchAll {
	public static readonly type = `${ActionScope} Fetch All`;

	public constructor(public readonly participantType: string) {}
}

export const SectionActions = { FetchAll };
