<?php

namespace App\Http\Controllers;

use App\Models\ParticipantType;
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
}
