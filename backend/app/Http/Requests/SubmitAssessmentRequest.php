<?php

namespace App\Http\Requests;

use App\Models\AnswerOption;
use App\Models\ParticipantType;
use App\Models\Question;
use App\Models\QuestionGroup;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class SubmitAssessmentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "participantType" => [
                "required",
                "string",
                Rule::exists("participant_types", "code"),
            ],
            "answers" => ["required", "array", "min:1"],
            "answers.*" => ["required", "array"],
            "answers.*.*" => ["required", "array"],
            "answers.*.*.*" => ["required", "integer"],
        ];
    }

    /**
     * Domain-level validation against active sections, question groups,
     * participant-specific question banks, and answer option IDs.
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                // Abort deep DB checks if base structural rules already failed
                if ($validator->errors()->isNotEmpty()) {
                    return;
                }

                $participantCode = $this->input("participantType");
                $submittedAnswers = $this->input("answers", []);

                /** @var ParticipantType $participantType */
                $participantType = ParticipantType::firstOrFail("code", $participantCode);
                if (! $participantType) {
                    return;
                }

                // 1. Load valid AnswerOption primary keys (adjust column name if your PK is `ao_id` vs `id`)
                $answerOptionModel = new AnswerOption;
                $validAnswerOptionIds = AnswerOption::pluck($answerOptionModel->getKeyName())->all();

                // 2. Load active sections assigned to this participant type
                $expectedSections = $participantType->sections()
                    ->where("is_active", true)
                    ->get(["sections.section_id", "sections.code"]);

                $expectedSectionCodes = $expectedSections->pluck("code")->all();
                $submittedSectionCodes = array_keys($submittedAnswers);

                // Check for missing or unexpected sections
                foreach (array_diff($expectedSectionCodes, $submittedSectionCodes) as $missingSection) {
                    $validator->errors()->add(
                        "answers.{$missingSection}",
                        "The {$missingSection} section is required for {$participantCode}.",
                    );
                }

                foreach (array_diff($submittedSectionCodes, $expectedSectionCodes) as $extraSection) {
                    $validator->errors()->add(
                        "answers.{$extraSection}",
                        "The {$extraSection} section is not valid for {$participantCode}.",
                    );
                }

                // 3. Load the 2 question groups ("demand", "resource")
                $questionGroups = QuestionGroup::all(["qg_id", "code"]);
                $expectedGroupCodes = $questionGroups->pluck("code")->all();
                $groupCodeToId = $questionGroups->pluck("qg_id", "code")->all();

                // 4. Load all active questions for this participant grouped by [section_id][qg_id]
                $activeQuestions = Question::where("pt_id", $participantType->pt_id)
                    ->where("is_active", true)
                    ->get(["question_id", "section_id", "qg_id"])
                    ->groupBy(["section_id", "qg_id"]);

                // 5. Validate each expected section -> question group -> question -> answerOptionId
                foreach ($expectedSections as $section) {
                    $sectionCode = $section->code;

                    if (! isset($submittedAnswers[$sectionCode]) || ! is_array($submittedAnswers[$sectionCode])) {
                        continue;
                    }

                    $submittedGroups = $submittedAnswers[$sectionCode];
                    $submittedGroupCodes = array_keys($submittedGroups);

                    foreach (array_diff($expectedGroupCodes, $submittedGroupCodes) as $missingGroup) {
                        $validator->errors()->add(
                            "answers.{$sectionCode}.{$missingGroup}",
                            "The {$missingGroup} question group is required in {$sectionCode}.",
                        );
                    }

                    foreach (array_diff($submittedGroupCodes, $expectedGroupCodes) as $extraGroup) {
                        $validator->errors()->add(
                            "answers.{$sectionCode}.{$extraGroup}",
                            "The {$extraGroup} question group is invalid in {$sectionCode}.",
                        );
                    }

                    foreach ($expectedGroupCodes as $groupCode) {
                        if (! isset($submittedGroups[$groupCode]) || ! is_array($submittedGroups[$groupCode])) {
                            continue;
                        }

                        $qgId = $groupCodeToId[$groupCode];
                        $submittedQuestionMap = $submittedGroups[$groupCode];

                        $expectedQuestionIds = $activeQuestions
                            ->get($section->section_id, collect())
                            ->get($qgId, collect())
                            ->pluck("question_id")
                            ->all();

                        $submittedQuestionIds = array_map("intval", array_keys($submittedQuestionMap));

                        // Ensure every active question in this group is answered
                        foreach (array_diff($expectedQuestionIds, $submittedQuestionIds) as $missingQuestionId) {
                            $validator->errors()->add(
                                "answers.{$sectionCode}.{$groupCode}.{$missingQuestionId}",
                                "Question {$missingQuestionId} must be answered.",
                            );
                        }

                        // Reject question IDs that do not belong to this participant/section/group
                        foreach (array_diff($submittedQuestionIds, $expectedQuestionIds) as $invalidQuestionId) {
                            $validator->errors()->add(
                                "answers.{$sectionCode}.{$groupCode}.{$invalidQuestionId}",
                                "Question {$invalidQuestionId} does not belong to {$participantCode} -> {$sectionCode} -> {$groupCode}.",
                            );
                        }

                        // Ensure every selected answer option ID exists in answer_options
                        foreach ($submittedQuestionMap as $questionId => $answerOptionId) {
                            if (! in_array((int) $answerOptionId, $validAnswerOptionIds, true)) {
                                $validator->errors()->add(
                                    "answers.{$sectionCode}.{$groupCode}.{$questionId}",
                                    "The selected answer option ({$answerOptionId}) for question {$questionId} is invalid.",
                                );
                            }
                        }
                    }
                }
            },
        ];
    }
}
