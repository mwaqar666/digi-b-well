export interface IAssessment {
	participantType: string;
	answers: SectionAnswerMap;
}

export type SectionAnswerMap = Record<string, QuestionGroupAnswerMap>; // sectionCode => IQuestionGroupAnswerMap

export type QuestionGroupAnswerMap = Record<string, QuestionAnswerMap>; // questionGroupCode => IQuestionAnswerMap

export type QuestionAnswerMap = Record<number, number>; // questionId => answerOptionId

/**
 * {
 * participantType: "leader" / "employee",
 * answers: {
 * 	technological: {
 * 		demand: {
 *			questionId01: answerOptionId1,
 *			questionId02: answerOptionId3,
 *			questionId03: answerOptionId2,
 *			questionId04: answerOptionId5,
 *			questionId05: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId06: answerOptionId1,
 *			questionId07: answerOptionId3,
 *			questionId08: answerOptionId2,
 *			questionId09: answerOptionId5,
 *			questionId10: answerOptionId4,
 * 		},
 * 	},
 * 	individual: {
 * 		demand: {
 *			questionId11: answerOptionId1,
 *			questionId12: answerOptionId3,
 *			questionId13: answerOptionId2,
 *			questionId14: answerOptionId5,
 *			questionId15: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId16: answerOptionId1,
 *			questionId17: answerOptionId3,
 *			questionId18: answerOptionId2,
 *			questionId19: answerOptionId5,
 *			questionId20: answerOptionId4,
 * 		},
 * 	},
 * 	group: {
 * 		demand: {
 *			questionId21: answerOptionId1,
 *			questionId22: answerOptionId3,
 *			questionId23: answerOptionId2,
 *			questionId24: answerOptionId5,
 *			questionId25: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId26: answerOptionId1,
 *			questionId27: answerOptionId3,
 *			questionId28: answerOptionId2,
 *			questionId29: answerOptionId5,
 *			questionId30: answerOptionId4,
 * 		},
 * 	},
 * 	leadership: {
 * 		demand: {
 *			questionId31: answerOptionId1,
 *			questionId32: answerOptionId3,
 *			questionId33: answerOptionId2,
 *			questionId34: answerOptionId5,
 *			questionId35: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId36: answerOptionId1,
 *			questionId37: answerOptionId3,
 *			questionId38: answerOptionId2,
 *			questionId39: answerOptionId5,
 *			questionId40: answerOptionId4,
 * 		},
 * 	},
 * 	organizational: {
 * 		demand: {
 *			questionId41: answerOptionId1,
 *			questionId42: answerOptionId3,
 *			questionId43: answerOptionId2,
 *			questionId44: answerOptionId5,
 *			questionId45: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId46: answerOptionId1,
 *			questionId47: answerOptionId3,
 *			questionId48: answerOptionId2,
 *			questionId49: answerOptionId5,
 *			questionId50: answerOptionId4,
 * 		},
 * 	},
 * 	overarching: {
 * 		demand: {
 *			questionId51: answerOptionId1,
 *			questionId52: answerOptionId3,
 *			questionId53: answerOptionId2,
 *			questionId54: answerOptionId5,
 *			questionId55: answerOptionId4,
 * 		},
 * 		resource: {
 *			questionId56: answerOptionId1,
 *			questionId57: answerOptionId3,
 *			questionId58: answerOptionId2,
 *			questionId59: answerOptionId5,
 *			questionId60: answerOptionId4,
 * 		},
 * 	},
 * }
 * }
 */
