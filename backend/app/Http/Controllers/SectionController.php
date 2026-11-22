<?php

namespace App\Http\Controllers;

use App\Models\ParticipantType;
use App\Models\QuestionGroup;
use App\Models\Section;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Collection;

class SectionController extends Controller
{
    /**
     * @return array{sections: Collection<int, Section>}
     */
    public function index(ParticipantType $participantType)
    {
        /** @var Collection<int, Section> $sections */
        $sections = $participantType->sections()->select(["sections.section_id", "code"])->with([
            "translations" => function (HasMany $query) {
                $query->select(["section_translations.section_id", "language_code", "title", "description"]);
            },
        ])->orderBy("sort_order")->get();

        return compact("sections");
    }

    /**
     * @return array{questionGroups: Collection<int, QuestionGroup>}
     */
    public function questions(ParticipantType $participantType, Section $section)
    {
        /** @var Collection<int, QuestionGroup> $questionGroups */
        $questionGroups = QuestionGroup::select(["question_groups.qg_id", "code"])->with([
            "translations" => function (HasMany $query) {
                $query->select(["question_group_translations.qg_id", "language_code", "title", "description"]);
            },
            "questions" => function (HasMany $query) use ($participantType, $section) {
                $query->select(["questions.question_id", "questions.qg_id"])->with([
                    "translations" => function (HasMany $query) {
                        $query->select(["question_translations.question_id", "language_code", "body"]);
                    },
                ])->where("questions.section_id", $section->section_id)->where("questions.pt_id", $participantType->pt_id)->orderBy("sort_order");
            },
        ])->orderBy("sort_order")->get();

        return compact("questionGroups");
    }
}
