<?php

namespace App\Http\Controllers;

use App\Models\AnswerOption;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Collection;

class AnswerOptionController extends Controller
{
    /**
     * @return array{answerOptions: Collection<int, AnswerOption>}
     */
    public function index()
    {
        /** @var Collection<int, AnswerOption> $answerOptions */
        $answerOptions = AnswerOption::select(["answer_options.ao_id", "value"])->with([
            "translations" => function (HasMany $query) {
                $query->select(["answer_option_translations.ao_id", "language_code", "body"]);
            },
        ])->get();

        return compact("answerOptions");
    }
}
