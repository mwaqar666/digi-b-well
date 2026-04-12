<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\ParticipantType;
use DigiB\Models\Question;

class QuestionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $manager = ParticipantType::where("pt_name", "Managers")->firstOrFail();
        $employee = ParticipantType::where("pt_name", "Employees")->firstOrFail();

        // 1. Prepare empty arrays for you to drop the question data into later
        $managerQuestionsBySection = [
            // Example structure:
            "Technological Level" => [
                "Demand Question" => [
                    "en" => [
                        "I need to use multiple IT systems and software programs daily to complete my work.",
                        "Because of the nature of my work, I need access to the most effective and up-to-date digital tools (e.g., software, online platforms, data analytics tools) to perform well.",
                        "My work places high demands on the use of AI and automation systems.",
                        "My work requires powerful and modern hardware (e.g., computer, laptop, monitor, processor, or other physical devices) as it cannot be done effectively on older or slower equipment.",
                        "The digital tools we use make my work more complex and skill-demanding."
                    ],
                ],
                "Resource Question" => [
                    "en" => [
                        "My team has created clear digital workflows so that I knows how tasks should be carried out and in what format they should be delivered.",
                        "Digital systems in my organisation are well integrated, allowing me to switch between them seamlessly without re-entering data, duplicating work, or creating workarounds.",
                        "I use high-quality, up-to-date software that meets professional standards.",
                        "A good portion of my manual tasks is effectively automated and streamlined through AI.",
                        "New digital tools enable me to accomplish tasks I couldn't do before and move my work forward.",
                    ],
                ]
            ],
            "Individual Level" => [
                "Demand Question" => [
                    "en" => [
                        "The rapid pace of digitalisation and AI adoption makes me feel anxious.",
                        "Learning to use new digital tools takes a lot of my personal time and energy.",
                        "I struggle to maintain focus and concentration because of frequent digital interruptions and notifications.",
                        "I feel mentally tired or overwhelmed from processing large amounts of information through digital screens and interfaces.",
                        "I fear that my role will become less important as more tasks are automated."
                    ],
                ],
                "Resource Question" => [
                    "en" => [
                        "I really enjoy learning about new technologies, even when I'm not working.",
                        "I actively look for new ideas or technologies that could make my work more effective.",
                        "I feel comfortable experimenting with new digital tools, even if I might make mistakes.",
                        "I see digital technologies as opportunities to make my work more effective.",
                        "I am enthusiastic about the learning opportunities created by new technologies.",
                    ],
                ]
            ],
            "Group Level" => [
                "Demand Question" => [
                    "en" => [
                        "In my team, employees have very different levels of digital skills, which makes collaboration on digital tasks challenging.",
                        "In my team, employees sometimes show impatience when someone has technical issues or struggles to use corporate digital tools quickly.",
                        "In my team, employees may get frustrated if others don't respond to work messages within a few minutes.",
                        "In my team, digital tools make it easier for tasks to be shifted onto others without clear accountability.",
                        "In my team, cultural or generational differences create tension around digital work expectations and communication styles."
                    ]
                ],
                "Resource Question" => [
                    "en" => [
                        "In my team, we have regular check-ins to keep everyone updated and to resolve problems or misunderstandings.",
                        "In my team, we have shared online repositories or knowledge bases where important information and documents are easy to find.",
                        "In my team, employees support each other in learning and using digital technologies.",
                        "In my team, the culture encourages employees to ask for help with digital tools without fear of judgment.",
                        "The digital tools we use for collaboration and task management are well designed and make teamwork efficient.",
                    ]
                ]
            ],
            "Leadership Level" => [
                "Demand Question" => [
                    "en" => [
                        "To keep work moving, I introduce new digital tools or processes and expect my team to start using them within short timeframes.",
                        "When digital tools are used incorrectly or inconsistently, I give direct feedback and expect corrections to be made.",
                        "I expect employees to take initiative in learning and using new technologies, even when I don't provide step-by-step guidance.",
                        "I use digital dashboards or task-tracking systems to stay informed about my employees progress, and I request frequent status updates or reports.",
                        "I take the outcomes of attempts to automate tasks or apply new digital tools into account in performance discussions and evaluations."
                    ]
                ],
                "Resource Question" => [
                    "en" => [
                        "When new digital tools are introduced, I point employees to the available training and support options (e.g., tutorials, helpdesk, super-users, internal guides).",
                        "Before expecting employees to use a new digital tool, I use it myself enough to understand the basics and likely issues.",
                        "During periods of digital change, I set aside time for questions, troubleshooting, and feedback (e.g., check-ins, office hours).",
                        "I share timely, practical updates with my team about digital changes and initiatives (e.g., what is changing, when, and what it means for our work).",
                        "I encourage knowledge sharing in the team when we adopt new digital tools (e.g., peer support, short demos, shared tips/templates).",
                    ]
                ]
            ],
            "Organizational Level" => [
                "Demand Question" => [
                    "en" => [
                        "My organisation often changes its digital tools or strategic priorities (e.g., switching platforms or redefining key digital projects).",
                        "In my organisation, strict departmental boundaries and/or a rigid hierarchy may slow down decision-making.",
                        "In my organisation, when new digital projects are launched, employees' regular duties are not reduced.",
                        "My organisation introduces new digital projects without providing additional staff to handle the extra work.",
                        "Digitalisation in my organisation has resulted in restructuring, where some departments have been downsized or merged."
                    ]
                ],
                "Resource Question" => [
                    "en" => [
                        "My organisation clearly communicates its strategy, goals, and decisions related to implementing new digital tools and processes.",
                        "My organisation provides sufficient administrative and/or technical support to help employees manage digital reporting tasks.",
                        "My organisation has policies that enable employees to participate in decision-making about implementing new digital tools and processes.",
                        "My organisation offers employees regular training and development programmes on how to use new digital tools and technologies.",
                        "My organisation's IT and data security teams are well resourced and provide reliable, timely support to employees using digital tools.",
                    ]
                ]
            ],
            "Overarching Level" => [
                "Demand Question" => [
                    "en" => [
                        "Frequent changes in laws and rules about data protection and digital technology make it harder for my organisation to run digital projects.",
                        "Economic and budget pressures at the national or regional level limit how much money is available for digital transformation.",
                        "There is strong pressure from the market and society for our organisation to deliver faster and more digital services.",
                        "Very different levels of digital literacy among clients, citizens, or partner organisations make it difficult to implement digital initiatives.",
                        "My organisation needs to balance going digital with still providing good service to people who aren't comfortable using digital tools.",
                        "Cybersecurity risks and data breaches in our field create extra pressure to focus on safety and risk management.",
                        "Legal and ethical requirements on how to integrate new technologies create hesitation in adoption.",
                        "Public attention and accountability create pressure to make sure our digital projects are successful and visible.",
                        "The limited availability of skilled IT professionals in the labour market slows down our digital projects.",
                        "Geopolitical risks, such as international conflicts or trade restrictions, threaten our organisation's digital supply chains and security.",
                    ]
                ],
                "Resource Question" => [
                    "en" => [
                        "International agreements and standards help our organisation integrate digital systems with partners abroad.",
                        "Long-term national funding gives our organisation stability to invest in digital projects.",
                        "Partnerships with other organisations give us chances to test and try out new digital solutions.",
                        "Public campaigns that promote digital skills and trust in e-services make it easier for us to introduce new digital tools.",
                        "Government tax incentives or subsidies encourage our organisation to invest in new digital technologies.",
                        "National and EU cybersecurity rules give us clear guidance on how to keep our digital systems safe.",
                        "Collaboration across different sectors helps us share experiences and learn from others about digital transformation.",
                        "Current laws give our organisation enough flexibility to try out new and innovative digital ideas.",
                        "Professional networks and associations give us access to digital expertise and examples of transformation success.",
                        "International examples and benchmarks provide inspiration and guidance for digital transformation efforts.",
                    ]
                ]
            ]
        ];

        $employeeQuestionsBySection = [
            // Example empty mapping for Employees
        ];

        \WP_CLI::log("  -> Processing Manager questions...");
        $this->seedQuestionsForParticipant($manager, $managerQuestionsBySection);

        \WP_CLI::log("  -> Processing Employee questions...");
        $this->seedQuestionsForParticipant($employee, $employeeQuestionsBySection);
    }

    /**
     * Helper logic to map questions directly to the junction table.
     *
     * @param ParticipantType $participantType
     * @param array $questionsMap
     */
    private function seedQuestionsForParticipant(ParticipantType $participantType, array $questionsMap)
    {
        // 1. Cache lookups to avoid thousands of repeated DB queries
        $questionTypes = \DigiB\Models\QuestionType::all()->pluck("qt_id", "qt_name")->toArray();
        $languages = \DigiB\Models\Language::all()->pluck("lang_id", "lang_symbol")->toArray();

        // 2. Get all connected junction rows using the relationship
        $junctions = $participantType->participantTypeSections()->with("section")->get();

        foreach ($junctions as $junction) {
            $sectionName = $junction->section->sec_name;

            // 3. If we have questions mapped to this section in the array above
            if (isset($questionsMap[$sectionName])) {
                foreach ($questionsMap[$sectionName] as $typeName => $langs) {
                    
                    if (!isset($questionTypes[$typeName])) {
                        \WP_CLI::warning("QuestionType not found: {$typeName}");
                        continue;
                    }
                    $qtId = $questionTypes[$typeName];

                    foreach ($langs as $langSymbol => $sentences) {
                        
                        if (!isset($languages[$langSymbol])) {
                            \WP_CLI::warning("Language symbol not found: {$langSymbol}");
                            continue;
                        }
                        $langId = $languages[$langSymbol];

                        foreach ($sentences as $text) {
                            
                            // A. Insert the core question
                            $question = Question::create([
                                "q_pts_id" => $junction->pts_id,
                                "q_qt_id" => $qtId,
                            ]);

                            // B. Insert the translation
                            \DigiB\Models\QuestionLang::create([
                                "ql_q_id" => $question->q_id,
                                "ql_lang_id" => $langId,
                                "ql_question_text" => $text,
                            ]);

                        }
                    }
                }
            }
        }
    }
}
