const ActionScope = "[Assessment]";

class SetParticipantType {
	public static readonly type = `${ActionScope} Set Participant Type`;

	public constructor(public readonly participantType: string) {}
}

class SetAnswerOption {
	public static readonly type = `${ActionScope} Set Answer Option`;

	public constructor(
		public readonly answerOptionId: number,
		public readonly questionId: number,
		public readonly questionGroupCode: string,
		public readonly sectionCode: string,
	) {}
}

class CalculateResult {
	public static readonly type = `${ActionScope} Calculate Result`;
}

export const AssessmentActions = { SetParticipantType, SetAnswerOption, CalculateResult };
