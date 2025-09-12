import { QuestionType } from "@/pages/assessment-tool/store/assessment.type";

import type { ISection} from "@/pages/assessment-tool/store/assessment.type";

export const AssessmentData: ISection[] = [
	{
		sectionId: "digital-maturity-and-readiness",
		sectionTitle: "Section 1: Digital Maturity & Readiness",
		sectionQuestions: [
			{
				questionId: "s01-q01",
				questionTitle: "Please indicate how much you agree or disagree with the following statements about your digital confidence and your organization’s readiness for digital transformation. On a scale of 1 to 5 (1 being strongly disagree and 5 being strongly agree).",
				questionSubQuestions: [
					{
						subQuestionId: "s01-q01-sq01",
						subQuestionTitle: "I feel confident in my ability to use digital tools required to do the job.",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s01-q01-sq01-c01",
								choiceText: "Strongly disagree",
							},
							{
								choiceId: "s01-q01-sq01-c02",
								choiceText: "Disagree",
							},
							{
								choiceId: "s01-q01-sq01-c03",
								choiceText: "Neutral",
							},
							{
								choiceId: "s01-q01-sq01-c04",
								choiceText: "Agree",
							},
							{
								choiceId: "s01-q01-sq01-c05",
								choiceText: "Strongly agree",
							},
						],
					},
					{
						subQuestionId: "s01-q01-sq02",
						subQuestionTitle: "I receive adequate support and training to keep up with digital transformation.",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s01-q01-sq02-c01",
								choiceText: "Strongly disagree",
							},
							{
								choiceId: "s01-q01-sq02-c02",
								choiceText: "Disagree",
							},
							{
								choiceId: "s01-q01-sq02-c03",
								choiceText: "Neutral",
							},
							{
								choiceId: "s01-q01-sq02-c04",
								choiceText: "Agree",
							},
							{
								choiceId: "s01-q01-sq02-c05",
								choiceText: "Strongly agree",
							},
						],
					},
				],
			},
			{
				questionId: "s01-q02",
				questionTitle: "Please evaluate how well your organization assesses its digital capabilities and needs for the employees.",
				questionSubQuestions: [
					{
						subQuestionId: "s01-q02-sq01",
						subQuestionTitle: "How often does your organization evaluate your digital capabilities and needs?",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s01-q02-sq01-c01",
								choiceText: "Regularly and systematically (e.g., through scheduled assessments or reviews)",
							},
							{
								choiceId: "s01-q02-sq01-c02",
								choiceText: "Occasionally, when issues arise or new tools are needed",
							},
							{
								choiceId: "s01-q02-sq01-c03",
								choiceText: "Rarely, with no structured evaluation process",
							},
							{
								choiceId: "s01-q02-sq01-c04",
								choiceText: "I’m not sure / I don’t know",
							},
						],
					},
				],
			},
			{
				questionId: "s01-q03",
				questionTitle: "Please evaluate the digital tools provided by your organization",
				questionSubQuestions: [
					{
						subQuestionId: "s01-q03-sq01",
						subQuestionTitle: "How would you evaluate the digital tools provided by your organization in terms of usability and updates?",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s01-q03-sq01-c01",
								choiceText: "Excellent – Tools are regularly updated and very user-friendly",
							},
							{
								choiceId: "s01-q03-sq01-c02",
								choiceText: "Fair – Tools are usable but could be more intuitive or updated more often",
							},
							{
								choiceId: "s01-q03-sq01-c03",
								choiceText: "Poor – Tools are outdated or difficult to use",
							},
							{
								choiceId: "s01-q03-sq01-c04",
								choiceText: "Very Poor – Tools are rarely updated and often frustrating to use",
							},
						],
					},
				],
			},
			{
				questionId: "s01-q04",
				questionTitle: "Please evaluate how prepared your team or department is when it comes to adopting new digital systems or processes",
				questionSubQuestions: [
					{
						subQuestionId: "s01-q04-sq01",
						subQuestionTitle: "How would you describe your team’s readiness to adapt to new digital tools or workflows?",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s01-q04-sq01-c01",
								choiceText: "Highly prepared – We adapt quickly and support one another during digital transformation",
							},
							{
								choiceId: "s01-q04-sq01-c02",
								choiceText: "Generally prepared – We manage well, though some adjustments take time",
							},
							{
								choiceId: "s01-q04-sq01-c03",
								choiceText: "Somewhat prepared – We adapt, but often need additional support or time",
							},
							{
								choiceId: "s01-q04-sq01-c04",
								choiceText: "Not very prepared – Changes are challenging and disrupt our workflow",
							},
							{
								choiceId: "s01-q04-sq01-c05",
								choiceText: "Unprepared – We struggle significantly with digital transformation",
							},
						],
					},
				],
			},
		],
	},
	{
		sectionId: "digital-stress-burnout-and-upskilling-needs",
		sectionTitle: "Section 2: Digital Stress, Burnout & Upskilling Needs",
		sectionQuestions: [
			{
				questionId: "s02-q01",
				questionTitle: "Please consider how the number of digital tools and platforms you use affects your sense of overwhelm in daily tasks.",
				questionSubQuestions: [
					{
						subQuestionId: "s02-q01-sq01",
						subQuestionTitle: "How often do you feel overwhelmed by the number of digital tools and platforms you are expected to use?",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s02-q01-sq01-c01",
								choiceText: "Very often",
							},
							{
								choiceId: "s02-q01-sq01-c02",
								choiceText: "Often",
							},
							{
								choiceId: "s02-q01-sq01-c03",
								choiceText: "Sometimes",
							},
							{
								choiceId: "s02-q01-sq01-c04",
								choiceText: "Rarely",
							},
							{
								choiceId: "s02-q01-sq01-c05",
								choiceText: "Never",
							},
						],
					},
				],
			},
			{
				questionId: "s02-q02",
				questionTitle: "Please evaluate how the flow of digital communication affects your ability to concentrate and be productive. Select the one answer that best reflects your experience.",
				questionSubQuestions: [
					{
						subQuestionId: "s02-q02-sq01",
						subQuestionTitle: "The constant flow of digital communication affects my focus and productivity.",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s02-q02-sq01-c01",
								choiceText: "Strongly agree – It significantly disrupts my focus and lowers my productivity",
							},
							{
								choiceId: "s02-q02-sq01-c02",
								choiceText: "Agree – It often affects my ability to concentrate or stay productive",
							},
							{
								choiceId: "s02-q02-sq01-c03",
								choiceText: "Neutral – I notice it sometimes, but it doesn’t impact me much",
							},
							{
								choiceId: "s02-q02-sq01-c04",
								choiceText: "Disagree – It rarely interferes with my focus or productivity",
							},
							{
								choiceId: "s02-q02-sq01-c05",
								choiceText: "Strongly disagree – I manage digital communication well without losing focus or productivity",
							},
						],
					},
				],
			},
			{
				questionId: "s02-q03",
				questionTitle: "Please rate your current level of digital stress based on your overall experience with technology use in your work.",
				questionSubQuestions: [
					{
						subQuestionId: "s02-q03-sq01",
						subQuestionTitle: "How would you rate your digital stress level?",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s02-q03-sq01-c01",
								choiceText: "Low",
							},
							{
								choiceId: "s02-q03-sq01-c02",
								choiceText: "Moderate",
							},
							{
								choiceId: "s02-q03-sq01-c03",
								choiceText: "High",
							},
							{
								choiceId: "s02-q03-sq01-c04",
								choiceText: "Very High",
							},
							{
								choiceId: "s02-q03-sq01-c05",
								choiceText: "None",
							},
						],
					},
				],
			},
			{
				questionId: "s02-q04",
				questionTitle: "Please select the statement that best reflects your experience",
				questionSubQuestions: [
					{
						subQuestionId: "s02-q04-sq01",
						subQuestionTitle: "I have experienced digital burnout or stress due to remote work or online collaboration tools.",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s02-q04-sq01-c01",
								choiceText: "I regularly feel mentally drained or stressed by remote work tools",
							},
							{
								choiceId: "s02-q04-sq01-c02",
								choiceText: "I experience digital burnout frequently while working remotely",
							},
							{
								choiceId: "s02-q04-sq01-c03",
								choiceText: "It happens occasionally, but I can manage",
							},
							{
								choiceId: "s02-q04-sq01-c04",
								choiceText: "I experience it only in specific situations",
							},
							{
								choiceId: "s02-q04-sq01-c05",
								choiceText: "Remote work and online tools do not cause me any digital burnout or stress",
							},
						],
					},
				],
			},
		],
	},
	{
		sectionId: "strategic-upskilling-and-digital-well-being",
		sectionTitle: "Section 3: Strategic Upskilling & Digital Well-Being",
		sectionQuestions: [
			{
				questionId: "s03-q01",
				questionTitle: `
					<div class="flex flex-col gap-2">
						<p class="font-body lg:text-xl">Please evaluate the potential impact of this statement on your work and your organisation's future.</p>
						<p class="font-body text-xl lg:text-2xl">Use the following scale</p>
						<ul>
							<li>
								<p class="font-body lg:text-xl"><span class="font-bold">Minimal Impact (irrelevant):</span> The statement is irrelevant to your role or organization; it has little or no influence on your work or outcomes.</p>
							</li>
							<li>
								<p class="font-body lg:text-xl"><span class="font-bold">Limited Impact:</span> The statement has some relevance, but it only slightly affects your work or your organization's functioning.</p>
							</li>
							<li>
								<p class="font-body lg:text-xl"><span class="font-bold">Moderate Impact:</span> The strategy moderately influences your work or organizational effectiveness, with some noticeable benefits.</p>
							</li>
							<li>
								<p class="font-body lg:text-xl"><span class="font-bold">Significant Impact:</span> The strategy strongly affects your work or organization, contributing to clear improvements in productivity or well-being.</p>
							</li>
							<li>
								<p class="font-body lg:text-xl"><span class="font-bold">Transformational Impact:</span> The strategy fundamentally changes how you or your organization operate, leading to major, long-term positive outcomes.</p>
							</li>
						</ul>					
					</div>
				`,
				questionSubQuestions: [
					{
						subQuestionId: "s03-q01-sq01",
						subQuestionTitle: "My organization has a clear and well-thought-out strategy for using digital tools to not only increase productivity and work efficiency but also to support employee well-being and mental health.",
						subQuestionType: QuestionType.SingleChoice,
						subQuestionChoices: [
							{
								choiceId: "s03-q01-sq01-c01",
								choiceText: "Minimal Impact (irrelevant)",
							},
							{
								choiceId: "s03-q01-sq01-c02",
								choiceText: "Limited Impact",
							},
							{
								choiceId: "s03-q01-sq01-c03",
								choiceText: "Moderate Impact",
							},
							{
								choiceId: "s03-q01-sq01-c04",
								choiceText: "Significant Impact",
							},
							{
								choiceId: "s03-q01-sq01-c05",
								choiceText: "Transformational Impact",
							},
						],
					},
				],
			},
		],
	},
];
