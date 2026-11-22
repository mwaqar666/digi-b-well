const ActionScope = "[Question]";

class FetchAll {
	public static readonly type = `${ActionScope} Fetch All`;

	public constructor(
		public readonly participantType: string,
		public readonly section: string,
	) {}
}

export const QuestionActions = { FetchAll };
