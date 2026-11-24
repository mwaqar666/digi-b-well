const ActionScope = "[Language]";

class FetchAll {
	public static readonly type = `${ActionScope} Fetch All`;
}

class SetLanguage {
	public static readonly type = `${ActionScope} Set Language`;

	public constructor(public readonly languageCode: string) {}
}

class GetLanguage {
	public static readonly type = `${ActionScope} Get Language`;
}

export const LanguageActions = { FetchAll, SetLanguage, GetLanguage };
