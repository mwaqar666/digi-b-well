const ActionScope = "[Language]";

class FetchAll {
	public static readonly type = `${ActionScope} Fetch All`;
}

class SetLanguage {
	public static readonly type = `${ActionScope} Set Selected Language`;

	public constructor(public readonly languageCode: string) {}
}

export const LanguageActions = { FetchAll, SetLanguage };
