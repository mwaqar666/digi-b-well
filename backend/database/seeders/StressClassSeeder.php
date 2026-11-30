<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\ParticipantType;
use App\Models\Section;
use App\Models\SectionStressClass;
use App\Models\StressClass;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class StressClassSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $stressContent = [
            "leader" => [
                "technological" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the technology environment may be creating pressure for both you and your team. When people need to juggle multiple systems, use outdated or poorly integrated tools, rely heavily on AI or automation, or work with hardware that is too slow for the task, the whole team can feel the strain. As a manager, this does not just affect your own work — it can also slow the team down, increase frustration, and make it harder for people to deliver reliably.

                            ✅ What can you do?

                            🛠️ Identify the biggest bottleneck for the team. Focus first on the system, device, or workflow that creates the most friction for day-to-day work.

                            📋 Advocate for one practical improvement. A clear request such as “This team needs better hardware” or “We need fewer systems in this process” is easier to act on than a broad concern.

                            🔁 Reduce rework and tool switching. Simplifying the workflow helps your team spend less time troubleshooting and more time on actual work.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest a workable fit between technology demands and the resources available to support them. For you and your team, that means the systems, software, hardware, and automation tools are mostly doing their job, even if the work is still digitally demanding. In this situation, your role as a manager is to keep the setup from drifting into frustration by noticing small signs of friction early.

                            ✅ What can you do?

                            🔍 Watch for early warning signs in the team. Repeated workarounds, duplicated data entry, or complaints about slow equipment often show that the balance is weakening.

                            🧰 Protect the tools and workflows that work well. Clear, stable digital routines reduce stress for everyone and help the team stay productive.

                            ⚙️ Review the team’s setup regularly. Small adjustments are easier to make before technology becomes a source of avoidable strain.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that technology may not be placing heavy pressure on the team right now, but the digital resources are also limited. That can make the current setup feel manageable in the short term, but it may leave your team unprepared when digital demands increase. As a manager, this is a good moment to strengthen the basics before problems grow.

                            ✅ What can you do?

                            🌱 Use the calmer period to prepare the team. Strengthen systems, workflows, and hardware before digital demands rise.

                            🧭 Improve one weak spot at a time. Even a small upgrade in one tool or process can make future change easier for the team.

                            🤝 Build clearer digital habits. Simple workflow clarity helps team members work more confidently and reduces confusion later.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong technological environment for both you and your team. The systems, software, automation, and hardware appear to be supporting demanding digital work rather than slowing it down. This is a strong foundation for leadership because it gives you the chance to use technology strategically, not just reactively.

                            ✅ What can you do?

                            🚀 Use the strong setup to improve team performance. Look for one team task that could become faster, smoother, or less repetitive.

                            🧪 Encourage small experiments. If the infrastructure is strong, it is a good time to test smarter workflows and better use of automation.

                            🌟 Help the team build on what works. Good technology is most valuable when it supports learning, efficiency, and steady improvement.
                        EOT
                    ],
                ],
                "individual" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital change may be taking a personal toll on you, while also affecting how you lead others through it. You may feel anxious about the pace of digitalisation, drained by constant learning, distracted by interruptions, or worried that automation could reduce the importance of your role. As a manager, that pressure can also make it harder to stay present, supportive, and steady for your team.

                            ✅ What can you do?

                            🌿 Protect your own focus first. If you are overloaded, it becomes harder to model calm and clear leadership for others.

                            📚 Learn in small steps. Break new tools into manageable parts so you can keep up without exhausting your energy.

                            🤝 Be open about learning. Showing that you are still learning can make it safer for your team to admit when they need help too.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest a fairly healthy balance between digital demands and personal resources. You may still feel some pressure from digital change, but you also seem curious, adaptable, and willing to learn. That combination is useful for managers because it helps you support your own development while also setting a constructive tone for your team.

                            ✅ What can you do?

                            🔍 Notice early signs of overload. If learning starts taking too much personal time or your concentration drops, that is a signal to slow down.

                            ⚙️ Keep your learning routine steady. Regular, short learning moments are easier to sustain than occasional big efforts.

                            🌱 Use your openness to model adaptability. Your attitude toward digital learning can shape how comfortable your team feels with change.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital change may not be creating strong pressure for you right now, but your personal digital resources may also not be especially strong. That can feel stable in the short term, but it may leave you less prepared when you need to guide others through faster digital change. For a manager, this is an important moment to build confidence before the next wave of demands arrives.

                            ✅ What can you do?

                            🧭 Build your own confidence gradually. Pick one digital skill or tool to strengthen so you feel more ready to support others.

                            📈 Use curiosity as a leadership asset. Even a small interest in new technologies can help you stay ahead of team needs.

                            🤝 Learn alongside your team. When formal expertise is limited, shared learning can still move the group forward.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong personal fit with digital change. You seem curious, comfortable experimenting, and open to seeing new technologies as opportunities. That is a valuable leadership trait because it helps you stay flexible, support innovation, and encourage learning in your team.

                            ✅ What can you do?

                            🚀 Use your curiosity actively. Look for one new idea, tool, or practice that could improve your own work and help your team.

                            🧪 Experiment in small, safe ways. Trying things out gradually makes it easier to learn without creating unnecessary risk.

                            🌟 Share your learning mindset. When managers show curiosity and confidence, it often helps others feel more willing to adapt too.
                        EOT
                    ],
                ],
                "group" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital teamwork may be creating pressure inside the team. Differences in digital skills, impatience when people have technical issues, frustration about response times, and unclear accountability can make collaboration feel tense and inefficient. Cultural or generational differences can add even more friction if the team does not have clear shared expectations.

                            ✅ What can you do?

                            🤝 Set simple team rules. Agree on response times, urgent channels, and who owns which tasks so people are not left guessing.

                            🗣️ Make it safe to ask for help. If team members feel judged for struggling with tools, problems stay hidden longer and become harder to fix.

                            📌 Address tension early. When digital expectations differ, it helps to talk about them openly before frustration builds.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the team has a workable balance between digital demands and team resources. There may still be differences in skill levels or occasional misunderstandings, but regular check-ins, shared information, mutual support, and efficient tools help the team stay coordinated. In this situation, your role as a manager is to keep those stabilisers in place.

                            ✅ What can you do?

                            🔍 Keep team routines consistent. Regular check-ins and shared information spaces help prevent small issues from becoming bigger ones.

                            🧰 Protect the habits that support collaboration. If people are helping each other and using the same tools well, those practices should be maintained.

                            🌱 Encourage open learning. A team that can ask questions without fear usually adapts better to digital change.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital teamwork may not be under heavy pressure right now, but the team may also lack strong routines and resources. That can feel stable in the short term, but it may leave the team unprepared if digital demands rise. As a manager, this is a good moment to strengthen the basics before problems grow.

                            ✅ What can you do?

                            🧭 Build one shared habit. A weekly check-in or a shared folder for key documents can improve coordination quickly.

                            🤝 Make support more visible. Encourage peer support and make it easy for people to ask for help.

                            🛠️ Improve one teamwork tool or process. Even a small improvement can reduce confusion and save time later.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong team environment for digital work. The team seems to have clear routines, supportive relationships, and efficient collaboration tools. That is a strong sign of digital readiness because it makes the team more able to learn, adapt, and solve problems together.

                            ✅ What can you do?

                            🚀 Use the team’s strengths to improve further. Share good practices so they spread naturally across the group.

                            🧪 Try small improvements as a team. If one workflow can be made clearer or faster, test it together.

                            🌟 Protect the safe culture. A team that can ask for help without judgment is better prepared for future digital change.
                        EOT
                    ],
                ],
                "leadership" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that your leadership style may sometimes add pressure during digital change. When new tools or processes are introduced quickly, feedback is direct, initiative is expected without much guidance, progress is closely monitored, and failed attempts can affect evaluations, employees may feel watched rather than supported. That can make digital change feel risky, especially for people who are still learning.

                            ✅ What can you do?

                            🤝 Slow the pace where possible. If the team is under pressure, give people enough time to adjust before expecting full performance.

                            🗣️ Be clear about priorities. Tell employees what matters most, what can wait, and where they can get help.

                            🌿 Separate learning from judgement. Early mistakes should be treated as part of the learning process, not as proof of poor performance.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest a fairly good balance between leadership demands and leadership resources. You expect progress and accountability, but you also provide training options, practical information, time for questions, and shared learning opportunities. That is a strong setup because it combines direction with support.

                            ✅ What can you do?

                            🔍 Keep checking whether the balance still works. If employees start seeming overwhelmed, it may be a sign that expectations need adjusting.

                            📌 Make support easy to use. Training, guidance, and office hours are most effective when people know exactly where to find them.

                            🌱 Use your own familiarity with the tools to guide the team realistically. When leaders understand the basics themselves, they can set better expectations.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that leadership pressure may be lower right now, but the support structures may also be limited. That can feel calm in the short term, but it may leave employees to figure out digital change on their own when it arrives. As a manager, this is a good moment to strengthen the basics before pressure rises.

                            ✅ What can you do?

                            🧭 Build simple support routines. Even short check-ins or shared guides can make a big difference.

                            🤝 Share updates early. Clear, timely communication helps people prepare before a tool change becomes urgent.

                            📚 Encourage peer learning. When formal support is limited, team knowledge sharing can fill important gaps.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong leadership setup for digital change. You appear to combine expectations with support, role modelling, communication, and opportunities for shared learning. That is a strong sign of digital readiness because it helps employees adapt without feeling abandoned.

                            ✅ What can you do?

                            🚀 Keep using your leadership strengths. Clear guidance and active support help the team move through change more smoothly.

                            🧪 Encourage safe experimentation. People learn faster when they know mistakes will be used for improvement, not punishment.

                            🌟 Keep the team informed and involved. Good communication and shared learning make digital change easier to absorb over time.
                        EOT
                    ],
                ],
                "organizational" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the organisation-level environment may be creating pressure for both you and your team. Frequent changes in tools or priorities, slow decision-making, extra workload from new projects, not enough staff, and restructuring can make digital transformation feel unstable and heavy. As a manager, this can make it harder to plan work, protect your team’s capacity, and keep digital change moving in a realistic way.

                            ✅ What can you do?

                            🧭 Push for clearer priorities. When too many things are changing at once, the team needs to know what matters most right now.

                            📋 Protect workload capacity. New digital projects should come with realistic time, staffing, or a reduction in other duties.

                            🤝 Make support visible. Reliable IT help, administrative support, and clear communication can reduce strain for the whole team.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest a reasonable fit between organisational demands and organisational resources. The organisation may still be facing change, workload pressure, and structural complexity, but it also provides enough communication, support, training, and participation to help people manage it. This is usually a workable situation, as long as you keep an eye on whether the balance starts to shift.

                            ✅ What can you do?

                            🔍 Watch for early warning signs. If changes start arriving faster than support, the organisation may be drifting into strain.

                            🛠️ Keep communication clear and consistent. People cope better with digital change when they understand what is changing, why it matters, and where to get help.

                            🌱 Protect the strengths you already have. Training, support, and participation policies are valuable because they help the organisation stay adaptable.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the organisation is not under strong digital pressure right now, but the wider support for digital work may also be limited. That can feel stable in the short term, but it may also mean the organisation is not building enough readiness for future digital change. In practice, this can leave the system less prepared when new demands arrive.

                            ✅ What can you do?

                            🚀 Use the quieter period to build readiness. This is a good time to strengthen support systems, improve skills, and clarify responsibilities.

                            🧱 Strengthen the basics. Clear communication, simple processes, and reliable IT help can make future change much easier to absorb.

                            🤝 Encourage preparation before pressure rises. A little proactive investment now can prevent bigger problems later.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong organisational setup for digital change. Even if the organisation is under pressure, it appears to have enough communication, support, training, and participation to handle digital transformation well. That is a strong sign of digital readiness because it helps people adapt without losing direction or confidence.

                            ✅ What can you do?

                            🚀 Build on the strong foundation. Use the existing support, communication, and training systems actively.

                            🧪 Keep improving the process. If one workflow can become clearer or easier, use the organisation’s resources to refine it.

                            🌟 Preserve the good conditions. Strong organisational resources are valuable because they make future digital change easier to manage.
                        EOT
                    ],
                ],
                "overarching" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your results suggest that the wider environment is putting strong pressure on digital transformation. Frequent legal changes, budget limits, market pressure, weak client digital literacy, cybersecurity threats, and a shortage of skilled IT staff can all make digital projects harder to deliver. This situation often feels like the organisation is being pushed from several directions at once, while still needing to protect service quality and safety.

                            ✅ What can you do?

                            🧭 Prioritise the most critical projects first. Focus on the digital work that is legally necessary, safety-critical, or most valuable for service continuity.

                            🤝 Build external pressure into planning. Use phased timelines, realistic budgets, and a clear risk register so the organisation is not trying to do everything at once.

                            🔐 Strengthen resilience. Invest in cybersecurity, supplier security, and contingency plans so external shocks do not stop digital progress.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your results suggest that the wider environment is creating pressure, but the organisation still has enough resources and structure to handle it well. That means there may be regulatory, economic, or market challenges, but they are being managed without overwhelming the system. This is a workable position, although it still needs active monitoring because external conditions can change quickly.

                            ✅ What can you do?

                            👀 Keep watching the pressure points. Review whether laws, budget limits, or skill shortages are beginning to slow specific projects.

                            🛠️ Adjust before strain builds. If one external pressure starts to grow, make a small correction early instead of waiting for a bigger problem.

                            📢 Keep communication clear. Explain to stakeholders why some digital changes move faster than others, especially when service demands are rising.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your results suggest that external pressure on digital transformation is relatively limited, but the wider support for digital progress is also weak. This may feel stable, but it can also mean the organisation is not being pushed enough to innovate or prepare for future change. In practice, that can create a quiet but underdeveloped digital environment.

                            ✅ What can you do?

                            🌱 Use the calm period to build readiness. Start small pilots, improve digital skills, and prepare for the next wave of change before it arrives.

                            🔍 Identify one weak point. Pick one external risk, such as cybersecurity, labour shortages, or service accessibility, and strengthen it proactively.

                            🚀 Create a practical development goal. Use the low-pressure environment to test one improvement that increases capability without adding overload.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your results suggest that the wider environment is creating pressure, but the organisation has strong enough resources to respond well. This can happen when there is strong service demand, social pressure, or regulatory complexity, but also good internal capability, planning, and support. This is often the best position for moving forward, because the organisation can adapt without losing momentum.

                            ✅ What can you do?

                            🚀 Use the pressure as a driver for improvement. Turn external demands into a clear reason to strengthen systems, skills, and coordination.

                            🤝 Invest in the next step. Build capability in the areas most likely to matter next, such as cybersecurity, digital literacy, or service redesign.

                            🧠 Keep the organisation future-ready. Use the current strengths to prepare for more demanding conditions later rather than waiting for a crisis.
                        EOT
                    ],
                ],
            ],
            "employee" => [
                "technological" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that technology is making your work more demanding than it should be. You may need to work across several systems, adapt to frequent digital updates, use AI or automation tools, and rely on modern hardware just to do your job properly. When the tools you depend on are fragmented, slow, or difficult to use, the work can quickly become more tiring and stressful than necessary.

                            ✅ What can you do?

                            🛠️ Focus on the biggest friction point first. If one system, device, or step creates most of the strain, start there rather than trying to fix everything at once. Small improvements in the main bottleneck often make the biggest difference in daily work.

                            📋 Ask for one concrete improvement. A clear request such as “Can we reduce the number of tools in this workflow?” or “Can this device be upgraded?” is easier for others to respond to than a broad complaint.

                            🔁 Cut down on switching. Use shortcuts, templates, saved links, or one preferred way of working so you spend less energy moving between tools and more energy on the actual task. Reducing switching is a practical way to lower cognitive load and support smoother self-regulation during digital work.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the technology demands of your work are being matched by enough support and workable systems. You may still need to use multiple tools, keep up with updates, or adapt to changes in how tasks are done, but the software, hardware, and workflows are supporting you well enough to handle it. This usually feels busy, but it is still manageable.

                            ✅ What can you do?

                            🧰 Watch for early warning signs. Repeated logins, duplicated work, slow systems, or workarounds often show that the balance is starting to slip. It helps to notice these signs before they become routine.

                            🔍 Review small problems early. If one tool, workflow, or device is becoming harder to use, raise it before it turns into a bigger issue that affects the whole process.

                            ⚙️ Protect what works. Keep the routines and digital habits that save time and reduce frustration, because they are part of what keeps the current balance stable.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that technology is not putting a lot of pressure on you right now, but the support around it is also limited. That can mean the work is still possible, but the digital setup is not giving you much extra help. In the short term this may feel fine, but it can leave you less ready for future changes.

                            ✅ What can you do?

                            🌱 Improve one small thing. Choose one part of your digital workflow that could be simpler, faster, or less repetitive, and start there. Even a small improvement can reduce effort later.

                            🧭 Build readiness gradually. Even if the work is not highly demanding now, it helps to get familiar with one better tool, shortcut, or feature so you are less caught off guard later.

                            💡 Use calm periods well. When pressure is low, it is easier to prepare for future digital changes before they become urgent. That makes the next transition smoother.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong technological situation. You are dealing with demanding digital work, but the systems, tools, and hardware are giving you enough support to manage it well. This is a good position because technology is helping you move work forward instead of slowing you down.

                            ✅ What can you do?

                            🚀 Use the strong setup actively. Look for one task that could become faster, smoother, or less repetitive with the tools you already have.

                            🧪 Try one smarter workflow. Test a small improvement, such as a shortcut, integration, or better use of automation, and see whether it saves time or effort.

                            📈 Build on your strengths. Since the technology is already supportive, this is a good moment to use it for learning, efficiency, and better work quality.
                        EOT
                    ],
                ],
                "individual" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital change is taking a real toll on you personally. You may feel anxious about the pace of digitalisation and AI, tired from learning new tools, distracted by constant notifications, or worried that automation could make your role less important. This kind of pressure can drain energy, reduce concentration, and make it harder to keep up.

                            ✅ What can you do?

                            🌿 Protect your focus. Try to create short blocks of uninterrupted time so you can work without constant digital interruptions.

                            📚 Learn in smaller steps. Instead of trying to master everything at once, focus on one tool or feature at a time so the learning feels more manageable. Shorter, guided learning sequences tend to be easier to sustain than broad, overloaded efforts.

                            🤝 Ask for support early. If you feel overwhelmed, it helps to talk to someone before the stress builds up and starts affecting your confidence.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital demands and personal resources are fairly well matched. You may still feel some pressure from learning, notifications, or AI-related change, but you also seem able to stay curious and adapt without losing control. This is usually a manageable and healthy position.

                            ✅ What can you do?

                            🔍 Notice early signs of overload. If learning starts taking too much personal time or your concentration drops, treat that as a signal to slow down.

                            ⚙️ Keep your learning habits steady. Small, regular learning moments are often better than occasional intense efforts because they are easier to sustain and less likely to overwhelm you.

                            🌱 Protect your confidence. Remind yourself that adapting to digital change is a skill, not a test you have to pass perfectly. This supports self-efficacy, which is an important mechanism in behavior change and coping.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital change may not be creating strong pressure right now, but your personal digital resources may also not be especially strong. That can feel comfortable in the short term, but it may leave you less prepared when work becomes more digital or more complex.

                            ✅ What can you do?

                            🧭 Build your confidence gradually. Try one new tool, shortcut, or feature that could make your work easier.

                            📈 Use curiosity as a strength. Even a small interest in new technologies can help you build confidence over time.

                            💡 Make learning normal. Short, low-pressure learning moments are often enough to start strengthening your digital readiness.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong personal fit with digital change. You seem curious, open to learning, comfortable experimenting, and able to see new technologies as opportunities rather than threats. That is a very protective profile, because it helps you adapt while staying engaged.

                            ✅ What can you do?

                            🚀 Use your curiosity actively. Pick one new idea, tool, or method that could make your work more effective.

                            🧪 Keep experimenting safely. Try new digital tools in small ways so you can learn without pressure.

                            🌟 Build on your learning mindset. Your openness to technology is a strength you can use to support both your own work and others around you.
                        EOT
                    ],
                ],
                "group" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital teamwork is creating real strain in the group. Differences in digital skills, impatience with technical issues, pressure to reply immediately, unclear accountability, and tensions around communication styles can make collaboration feel tense and exhausting. When this happens, the team may spend more energy managing friction than getting work done.

                            ✅ What can you do?

                            🤝 Agree on simple team rules. A few clear expectations about response times, urgent messages, and where to ask for help can reduce stress fast.

                            🗣️ Make it safe to ask questions. If people feel judged for struggling with tools, they are less likely to speak up early.

                            📌 Clarify who does what. When digital tasks can be offloaded too easily, a shared sense of ownership helps prevent confusion and resentment. Clear roles also reduce the friction that often comes from poorly coordinated digital teamwork.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the team has enough support to handle digital collaboration reasonably well. You may still face different skill levels and occasional misunderstandings, but regular check-ins, shared knowledge, peer support, and efficient tools help keep the team on track. This is usually a workable and fairly stable situation.

                            ✅ What can you do?

                            🔍 Keep team routines consistent. Regular check-ins and shared places for information help prevent small issues from growing.

                            🧰 Protect the tools that work. If the collaboration tools are efficient, keep using them in a consistent way across the team. Consistency helps lower friction and supports continued use.

                            🌱 Keep the learning climate open. Even in a balanced team, it helps when people feel comfortable asking for help. A supportive climate improves engagement and makes adaptive change easier.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital teamwork is not especially demanding right now, but the team may also not have many strong digital routines or resources in place. That can feel calm for the moment, but it may leave the team less prepared when digital pressure increases.

                            ✅ What can you do?

                            🧭 Build one shared routine. A simple weekly check-in or a common folder for key documents can make a big difference.

                            📚 Make help easier to access. A small knowledge base or informal peer support can strengthen confidence over time.

                            🤝 Strengthen team habits early. Low pressure is a good moment to create the routines that will protect the team later.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong team environment for digital work. The group seems to have good communication, helpful routines, and a supportive climate for learning and asking questions. That is a strong sign of digital readiness because it helps the team handle change without breaking down.

                            ✅ What can you do?

                            🚀 Use the team’s strengths to improve even more. Share useful tips, shortcuts, or lessons learned so good practices spread naturally.

                            🧪 Keep testing small improvements. If one workflow can be made faster or clearer, try it as a team.

                            🌟 Protect the safe climate. When people can ask for help without judgment, the whole team becomes more adaptable.
                        EOT
                    ],
                ],
                "leadership" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that your supervisor’s approach to digital change may be creating pressure rather than support. If new tools are introduced quickly, mistakes are criticised, direction is unclear, progress is closely monitored, or failed attempts affect performance reviews, digital work can start to feel tense and risky instead of manageable. This can make it harder to learn, experiment, and stay confident during change.

                            ✅ What can you do?

                            🗣️ Ask for clearer expectations. A simple question like “What matters most in this new tool?” can reduce uncertainty.

                            🤝 Request support before speed. If possible, ask for training or a short walkthrough before being expected to perform perfectly.

                            🪴 Protect learning space. Remind yourself that early mistakes are part of learning, especially when systems are new.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that leadership demands and leadership support are fairly well matched. You may still need to adapt quickly and keep up with change, but your supervisor also provides training, communication, and feedback that make the process more manageable. This is usually a healthy setup because it combines direction with support.

                            ✅ What can you do?

                            🔍 Notice when balance starts to slip. If support becomes less frequent or feedback becomes more critical, take that as an early warning sign.

                            📌 Keep communication regular. Short, predictable check-ins can help prevent misunderstandings during digital change.

                            🌱 Use the support that is available. Training, feedback, and clear updates are most helpful when they are used early.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that digital leadership pressure may be relatively low, but support from the supervisor may also be limited. That can feel calm in the short term, but it may leave you less prepared when new tools or processes arrive. In that situation, people often have to figure things out on their own, which can make future change harder.

                            ✅ What can you do?

                            🧭 Ask for one small support step. A short explanation, a clearer update, or a quick check-in can make a real difference.

                            📚 Build your own backup plan. If formal guidance is limited, keep notes, save useful tips, and learn from colleagues.

                            🤝 Encourage shared learning. Even with little formal support, team-based knowledge sharing can fill some gaps.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong and supportive leadership climate for digital change. Your supervisor appears to guide change with training, clear communication, role modelling, time for support, and encouragement of teamwork. That is a strong sign of digital readiness because it helps people adapt without feeling left alone.

                            ✅ What can you do?

                            🚀 Make the most of the support. Use training, feedback, and team learning opportunities actively.

                            🧪 Try new tools with confidence. A supportive supervisor makes it safer to experiment and improve.

                            🌟 Help spread good practice. When leadership supports digital change well, it becomes easier for the whole team to learn and adapt.
                        EOT
                    ],
                ],
                "organizational" => [
                    "stress" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the organisation’s digital transformation is creating real pressure. Frequent changes in tools or priorities, rigid hierarchy, extra workload from new projects, not enough staff, and restructuring can make it hard to plan work and keep up. When this happens, digital change can feel disruptive instead of helpful.

                            ✅ What can you do?

                            🧭 Push for clearer priorities. When too many things change at once, it helps to know what matters most right now.

                            📋 Ask for workload protection. New digital projects should come with realistic time, staffing, or task reductions.

                            🤝 Seek for support. Reliable IT help, technical guidance, and clear communication can reduce strain fast.
                        EOT
                    ],
                    "balance-proportional" => [
                        "en" => <<<'EOT'
                            Your answers suggest that organisational demands and organisational resources are fairly well matched. There may still be change, workload pressure, or new systems to learn, but the organisation also provides enough communication, support, training, and involvement to help people manage it. This is usually a workable and stable situation.

                            ✅ What can you do?

                            🔍 Watch for early warning signs. If changes start arriving faster than support, the balance may be shifting.

                            🛠️ Keep communication clear. Stable digital change depends on people knowing what is changing, why, and where to get help.

                            🌱 Protect what works. Training, support, and participation policies are worth maintaining because they make future change easier.
                        EOT
                    ],
                    "balance-low" => [
                        "en" => <<<'EOT'
                            Your answers suggest that the organisation is not under strong digital pressure right now, but the support for digital work may also be limited. This can feel manageable in the short term, but it may leave the organisation less prepared for future digital change. In that kind of setting, digitalisation can stay slow or underdeveloped.

                            ✅ What can you do?

                            🚀 Use the quiet period to build readiness. Regular training and better support systems are easier to introduce before pressure increases.

                            🧱 Strengthen the basics. Clear communication, simple processes, and reliable help can make a big difference later.

                            🧭 Prepare for the next wave. Even if digital demands are low now, it helps to invest in support before problems appear.
                        EOT
                    ],
                    "readiness" => [
                        "en" => <<<'EOT'
                            Your answers suggest a strong organisational setup for digital change. Even if the organisation is facing change, it seems to have enough communication, support, training, and employee involvement to handle it well. That is a strong sign of digital readiness because it helps people adapt without losing direction.

                            ✅ What can you do?

                            🚀 Build on the strong foundation. Use the organisation’s communication, support, and training systems actively.

                            🧪 Keep improving the process. If one workflow can become clearer or easier, use the existing support to refine it.

                            🌟 Preserve the good conditions. Strong organisational resources are valuable because they make future digital change easier to absorb. Maintaining readiness is often more effective than rebuilding it later.
                        EOT
                    ],
                ],
            ],
        ];

        /**
         * @var Collection<int, int> $sectionIds
         */
        $sectionIds = Section::pluck("section_id");

        /**
         * @var Collection<string, int> $participantTypes
         */
        $participantTypes = ParticipantType::select(["pt_id", "code"])->with([
            "sections" => function (BelongsToMany $query) {
                $query->select(["sections.section_id", "sections.code"]);
            },
        ])->get();

        /**
         * @var Collection<string, string> $languageCodes
         */
        $languageCodes = Language::pluck("code");

        /**
         * @var Collection<int, StressClass> $stressClasses
         */
        $stressClasses = collect([StressClass::STRESS, StressClass::BALANCE_PROPORTIONAL, StressClass::BALANCE_LOW, StressClass::READINESS])->map(function (string $stressClass) {
            return StressClass::create([
                "code" => $stressClass,
                "name" => ucfirst(str_replace("-", " ", $stressClass)),
            ]);
        });

        $stressClasses->each(function (StressClass $stressClass) use ($sectionIds) {
            $stressClass->sections()->sync($sectionIds);
        });

        $participantTypes->each(function (ParticipantType $participantType) use ($stressContent, $languageCodes) {
            $ptSectionIds = $participantType->sections->pluck("section_id");

            $sectionStressClassIdsForParticipantType = SectionStressClass::whereIn("section_id", $ptSectionIds)->pluck("ssc_id")->map(fn (int $sscId) => ["ssc_id" => $sscId]);

            $participantType->participantStresses()->createMany($sectionStressClassIdsForParticipantType);

            $sectionStressContent = $stressContent[$participantType->code];

            $participantType->sections->each(function (Section $section) use ($sectionStressContent, $participantType, $languageCodes) {
                $sectionContent = $sectionStressContent[$section->code];

                foreach ($sectionContent as $stressClass => $languageContent) {
                    $translations = $languageCodes->map(function (string $languageCode) use ($languageContent) {
                        return [
                            "language_code" => $languageCode,
                            "body" => $languageContent[$languageCode] ?? "",
                        ];
                    });

                    StressClass::where("code", $stressClass)
                        ->firstOrFail()
                        ->sectionStressClasses()
                        ->where("section_id", $section->section_id)
                        ->firstOrFail()
                        ->participantStresses()
                        ->where("pt_id", $participantType->pt_id)
                        ->firstOrFail()
                        ->translations()
                        ->createMany($translations);
                }
            });
        });
    }
}
