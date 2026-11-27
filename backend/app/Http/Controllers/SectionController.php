<?php

namespace App\Http\Controllers;

use App\Models\ParticipantType;
use App\Models\Section;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Collection;

class SectionController extends Controller
{
    /**
     * @return array{sections: Collection<int, Section>, questionsCount: int}
     */
    public function index(ParticipantType $participantType)
    {
        $participantType->load([
            "sections" => function (BelongsToMany $query) {
                $query->select(["sections.section_id", "code"])->with([
                    "translations" => function (HasMany $query) {
                        $query->select(["section_translations.section_id", "language_code", "title", "description"]);
                    },
                ])->orderBy("sort_order");
            },
        ])->loadCount("questions");

        $sections = $participantType->sections;
        $questionsCount = $participantType->questions_count;

        return compact("sections", "questionsCount");
    }
}
