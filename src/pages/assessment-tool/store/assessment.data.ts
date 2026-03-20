import { QuestionType } from "@/pages/assessment-tool/store/assessment.enum";

import type { IQuestion, ISection, TQuestionId } from "@/pages/assessment-tool/store/assessment.type";

const generateQuestions = <QT extends QuestionType>(sectionId: `S${number}`, questionType: QT, questionTitles: string[]): IQuestion<QT>[] => {
	return questionTitles.map((questionTitle: string, index: number): IQuestion<QT> => {
		const questionId: TQuestionId<QT> = `${sectionId}-${questionType}-Q${index + 1}`;

		return { questionId, questionTitle, questionType };
	});
};

export const AssessmentData: ISection[] = [
	{
		sectionId: "technological-level",
		sectionTitle: "Section 01: Technological level",
		sectionQuestionGroups: {
			[QuestionType.DemandQuestion]: generateQuestions("S01", QuestionType.DemandQuestion, [
				"I need to use multiple IT systems and software programs daily to complete my work.",
				"Because of the nature of my work, I need access to the most effective and up-to-date digital tools (e.g., software, online platforms, data analytics tools) to perform well.",
				"My work places high demands on the use of AI and automation systems.",
				"My work requires powerful and modern hardware (e.g., computer, laptop, monitor, processor, or other physical devices) as it cannot be done effectively on older or slower equipment.",
				"The digital tools we use make my work more complex and skill-demanding.",
			]),
			[QuestionType.ResourceQuestion]: generateQuestions("S01", QuestionType.ResourceQuestion, [
				"My team has created clear digital workflows so that everyone knows how tasks should be carried out and in what format they should be delivered.",
				"Digital systems in my organisation are well integrated, allowing me to switch between them seamlessly without re-entering data, duplicating work, or creating workarounds.",
				"We use high-quality, up-to-date software that meets professional standards.",
				"A good portion of my manual tasks is effectively automated and streamlined through AI.",
				"New digital tools enable me to accomplish tasks I couldn't do before and move my work forward.",
			]),
		},
	},
	{
		sectionId: "individual-level",
		sectionTitle: "Section 02: Individual Level",
		sectionQuestionGroups: {
			[QuestionType.DemandQuestion]: generateQuestions("S02", QuestionType.DemandQuestion, [
				"The rapid pace of digitalisation and AI adoption makes me feel anxious.",
				"Learning to use new digital tools takes a lot of my personal time and energy.",
				"I struggle to maintain focus and concentration because of frequent digital interruptions and notifications.",
				"I feel mentally tired or overwhelmed from processing large amounts of information through digital screens and interfaces.",
				"I fear that my role will become less important as more tasks are automated.",
			]),
			[QuestionType.ResourceQuestion]: generateQuestions("S02", QuestionType.ResourceQuestion, [
				"I really enjoy learning about new technologies, even when I'm not working.",
				"I actively look for new ideas or technologies that could make my work more effective.",
				"I feel comfortable experimenting with new digital tools, even if I might make mistakes.",
				"I see digital technologies as opportunities to make my work more effective.",
				"I am enthusiastic about the learning opportunities created by new technologies.",
			]),
		},
	},
	{
		sectionId: "group-level",
		sectionTitle: "Section 03: Group Level",
		sectionQuestionGroups: {
			[QuestionType.DemandQuestion]: generateQuestions("S03", QuestionType.DemandQuestion, [
				"Team members have very different levels of digital skills, making collaboration on digital tasks challenging.",
				"My colleagues show impatience when someone has technical issues or struggles to use corporate digital tools quickly.",
				"My colleagues get frustrated if I don't respond to work messages within a few minutes.",
				"Digital tools make it easy for some people to offload tasks onto others without clear accountability.",
				"Cultural or generational differences within my team create tension around digital work expectations and communication styles.",
			]),
			[QuestionType.ResourceQuestion]: generateQuestions("S03", QuestionType.ResourceQuestion, [
				"We have regular team check-ins to keep everyone updated and to solve problems or misunderstandings.",
				"We have shared online repositories or knowledge bases where important information and documents are easy to find.",
				"Team members support each other in learning and using digital technologies.",
				"The team fosters members to ask for help with digital tools without judgment.",
				"The digital tools we use for collaboration and task management are well designed and make teamwork efficient.",
			]),
		},
	},
	{
		sectionId: "leadership-level",
		sectionTitle: "Section 04: Leadership Level",
		sectionQuestionGroups: {
			[QuestionType.DemandQuestion]: generateQuestions("S04", QuestionType.DemandQuestion, [
				"My supervisor frequently introduces new digital tools and processes and expects me to learn and use them quickly.",
				"My supervisor criticises me or other team members for mistaken or unreliable use of digital tools.",
				"My supervisor expects me to take initiative in using new technologies without providing detailed direction.",
				"My supervisor uses digital dashboards and task-tracking systems to closely monitor my progress and requires frequent updates or reports.",
				"Unsuccessful attempts to automate or apply new digital tools can negatively affect my performance review with my supervisor.",
			]),
			[QuestionType.ResourceQuestion]: generateQuestions("S04", QuestionType.ResourceQuestion, [
				"My supervisor ensures that training and support are available when new digital tools are introduced.",
				"My supervisor has strong digital competencies and leads by example in using new technologies.",
				"My supervisor sets aside time to communicate with me, offer support, and provide feedback during digital change.",
				"My supervisor provides employees with up-to-date information about digital changes and initiatives.",
				"My supervisor encourages team collaboration and knowledge sharing when learning new digital tools.",
			]),
		},
	},
	{
		sectionId: "organisational-level",
		sectionTitle: "Section 05: Organisational Level",
		sectionQuestionGroups: {
			[QuestionType.DemandQuestion]: generateQuestions("S05", QuestionType.DemandQuestion, [
				"My organisation often changes its digital tools or strategic priorities (e.g., switching platforms or redefining key digital projects), which makes it difficult to plan work effectively.",
				"My organisation has strict departmental boundaries and/or a rigid hierarchy, which slows down decision-making.",
				"In my organisation, when new digital projects are launched, my regular duties are not reduced, so my overall workload increases.",
				"My organisation introduces new digital projects without providing additional staff to handle the extra work.",
				"Digitalisation in my organisation has resulted in restructuring, where some departments have been downsized or merged.",
			]),
			[QuestionType.ResourceQuestion]: generateQuestions("S05", QuestionType.ResourceQuestion, [
				"My organisation clearly communicates its strategy, goals, and decisions related to the implementation of new digital tools and processes.",
				"Our organisation provides sufficient administrative or technical support to help employees manage digital reporting tasks.",
				"My organisation has policies that enable employees to participate in decision-making about the implementation of new digital tools and processes.",
				"My organisation offers employees regular training and development programmes on how to use new digital tools and technologies.",
				"My organisation's IT and data security teams are well resourced and provide reliable, timely support to employees using digital tools.",
			]),
		},
	},
];
