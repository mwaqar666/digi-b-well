import { QuestionType } from "@/pages/assessment-tool/store/assessment.enum";

import type { IQuestion, IQuestionGroup, ISection, TQuestionGroupId, TQuestionId } from "@/pages/assessment-tool/store/assessment.type";

interface IQuestionGroupFactoryParam {
	groupTitle: string;
	groupType: QuestionType;
	questions: string[];
}

interface ISectionFactoryParam {
	sectionId: string;
	questionGroups: IQuestionGroupFactoryParam[];
}

const generateQuestions = (questionGroupId: TQuestionGroupId, ...questions: string[]): IQuestion[] => {
	return questions.map((question: string, index: number): IQuestion => {
		const questionId: TQuestionId = `${questionGroupId}-Q${index + 1}`;

		return { questionId, questionTitle: question };
	});
};

const generateQuestionGroups = (sectionId: string, ...questionGroupFactoryParams: IQuestionGroupFactoryParam[]): IQuestionGroup[] => {
	return questionGroupFactoryParams.map(({ groupTitle, groupType, questions }): IQuestionGroup => {
		const questionGroupId: TQuestionGroupId = `${sectionId}-${groupType}`;
		const questionGroupQuestions: IQuestion[] = generateQuestions(questionGroupId, ...questions);

		return { questionGroupId, questionGroupTitle: groupTitle, questionGroupType: groupType, questionGroupQuestions };
	});
};

const generateSections = (...sectionFactoryParams: ISectionFactoryParam[]): ISection[] => {
	return sectionFactoryParams.map(({ sectionId, questionGroups }, sectionIndex: number): ISection => {
		const sectionNumber = (sectionIndex + 1).toString().padStart(2, "0");
		const sectionTitleToUpperCase = sectionId
			.split("-")
			.map((x) => x.charAt(0).toUpperCase().concat(x.slice(1)))
			.join(" ");
		const sectionTitle = "Section ".concat(sectionNumber, ": ").concat(sectionTitleToUpperCase);
		const sectionQuestionGroups = generateQuestionGroups(sectionId, ...questionGroups);

		return { sectionId, sectionTitle, sectionQuestionGroups };
	});
};

export const AssessmentData: ISection[] = generateSections(
	{
		sectionId: "technological-level",
		questionGroups: [
			{
				groupTitle: "Tell us about your technological demands",
				groupType: QuestionType.DemandQuestion,
				questions: [
					// Force Line-Break
					"I need to use multiple IT systems and software programs daily to complete my work.",
					"Because of the nature of my work, I need access to the most effective and up-to-date digital tools (e.g., software, online platforms, data analytics tools) to perform well.",
					"My work places high demands on the use of AI and automation systems.",
					"My work requires powerful and modern hardware (e.g., computer, laptop, monitor, processor, or other physical devices) as it cannot be done effectively on older or slower equipment.",
					"The digital tools we use make my work more complex and skill-demanding.",
				],
			},
			{
				groupTitle: "Tell us about your technological resources",
				groupType: QuestionType.ResourceQuestion,
				questions: [
					// Force Line-Break
					"My team has created clear digital workflows so that everyone knows how tasks should be carried out and in what format they should be delivered.",
					"Digital systems in my organisation are well integrated, allowing me to switch between them seamlessly without re-entering data, duplicating work, or creating workarounds.",
					"We use high-quality, up-to-date software that meets professional standards.",
					"A good portion of my manual tasks is effectively automated and streamlined through AI.",
					"New digital tools enable me to accomplish tasks I couldn't do before and move my work forward.",
				],
			},
		],
	},
	{
		sectionId: "individual-level",
		questionGroups: [
			{
				groupTitle: "Tell us about your individual demands",
				groupType: QuestionType.DemandQuestion,
				questions: [
					// Force Line-Break
					"The rapid pace of digitalisation and AI adoption makes me feel anxious.",
					"Learning to use new digital tools takes a lot of my personal time and energy.",
					"I struggle to maintain focus and concentration because of frequent digital interruptions and notifications.",
					"I feel mentally tired or overwhelmed from processing large amounts of information through digital screens and interfaces.",
					"I fear that my role will become less important as more tasks are automated.",
				],
			},
			{
				groupTitle: "Tell us about your individual resources",
				groupType: QuestionType.ResourceQuestion,
				questions: [
					// Force Line-Break
					"I really enjoy learning about new technologies, even when I'm not working.",
					"I actively look for new ideas or technologies that could make my work more effective.",
					"I feel comfortable experimenting with new digital tools, even if I might make mistakes.",
					"I see digital technologies as opportunities to make my work more effective.",
					"I am enthusiastic about the learning opportunities created by new technologies.",
				],
			},
		],
	},
	{
		sectionId: "group-level",
		questionGroups: [
			{
				groupTitle: "Tell us about your group demands",
				groupType: QuestionType.DemandQuestion,
				questions: [
					// Force Line-Break
					"Team members have very different levels of digital skills, making collaboration on digital tasks challenging.",
					"My colleagues show impatience when someone has technical issues or struggles to use corporate digital tools quickly.",
					"My colleagues get frustrated if I don't respond to work messages within a few minutes.",
					"Digital tools make it easy for some people to offload tasks onto others without clear accountability.",
					"Cultural or generational differences within my team create tension around digital work expectations and communication styles.",
				],
			},
			{
				groupTitle: "Tell us about your group resources",
				groupType: QuestionType.ResourceQuestion,
				questions: [
					// Force Line-Break
					"We have regular team check-ins to keep everyone updated and to solve problems or misunderstandings.",
					"We have shared online repositories or knowledge bases where important information and documents are easy to find.",
					"Team members support each other in learning and using digital technologies.",
					"The team fosters members to ask for help with digital tools without judgment.",
					"The digital tools we use for collaboration and task management are well designed and make teamwork efficient.",
				],
			},
		],
	},
	{
		sectionId: "leadership-level",
		questionGroups: [
			{
				groupTitle: "Tell us about your leadership demands",
				groupType: QuestionType.DemandQuestion,
				questions: [
					// Force Line-Break
					"My supervisor frequently introduces new digital tools and processes and expects me to learn and use them quickly.",
					"My supervisor criticises me or other team members for mistaken or unreliable use of digital tools.",
					"My supervisor expects me to take initiative in using new technologies without providing detailed direction.",
					"My supervisor uses digital dashboards and task-tracking systems to closely monitor my progress and requires frequent updates or reports.",
					"Unsuccessful attempts to automate or apply new digital tools can negatively affect my performance review with my supervisor.",
				],
			},
			{
				groupTitle: "Tell us about your leadership resources",
				groupType: QuestionType.ResourceQuestion,
				questions: [
					// Force Line-Break
					"My supervisor ensures that training and support are available when new digital tools are introduced.",
					"My supervisor has strong digital competencies and leads by example in using new technologies.",
					"My supervisor sets aside time to communicate with me, offer support, and provide feedback during digital change.",
					"My supervisor provides employees with up-to-date information about digital changes and initiatives.",
					"My supervisor encourages team collaboration and knowledge sharing when learning new digital tools.",
				],
			},
		],
	},
	{
		sectionId: "organisational-level",
		questionGroups: [
			{
				groupTitle: "Tell us about your organizational demands",
				groupType: QuestionType.DemandQuestion,
				questions: [
					// Force Line-Break
					"My organisation often changes its digital tools or strategic priorities (e.g., switching platforms or redefining key digital projects), which makes it difficult to plan work effectively.",
					"My organisation has strict departmental boundaries and/or a rigid hierarchy, which slows down decision-making.",
					"In my organisation, when new digital projects are launched, my regular duties are not reduced, so my overall workload increases.",
					"My organisation introduces new digital projects without providing additional staff to handle the extra work.",
					"Digitalisation in my organisation has resulted in restructuring, where some departments have been downsized or merged.",
				],
			},
			{
				groupTitle: "Tell us about your organizational resources",
				groupType: QuestionType.ResourceQuestion,
				questions: [
					// Force Line-Break
					"My organisation clearly communicates its strategy, goals, and decisions related to the implementation of new digital tools and processes.",
					"Our organisation provides sufficient administrative or technical support to help employees manage digital reporting tasks.",
					"My organisation has policies that enable employees to participate in decision-making about the implementation of new digital tools and processes.",
					"My organisation offers employees regular training and development programmes on how to use new digital tools and technologies.",
					"My organisation's IT and data security teams are well resourced and provide reliable, timely support to employees using digital tools.",
				],
			},
		],
	},
);
