<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["ao_id", "language_code", "body"])]
#[WithoutTimestamps]
#[Table(name: "answer_option_translations", key: "aot_id", keyType: "int")]
class AnswerOptionTranslation extends Model
{
    public function answerOption(): BelongsTo
    {
        return $this->belongsTo(AnswerOption::class, "ao_id", "ao_id");
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, "language_code", "code");
    }
}
