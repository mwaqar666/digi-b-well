export interface ParticipantType {
	code: string;
	name: string;
	description: string;
}

export interface ParticipantTypeResponse {
	participantTypes: ParticipantType[];
}
