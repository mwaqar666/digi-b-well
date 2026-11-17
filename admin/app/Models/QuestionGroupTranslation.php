<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["qg_id", "language_code", "title", "description"])]
#[WithoutTimestamps]
#[Table(name: "question_group_translations", key: "qgt_id", keyType: "int")]
class QuestionGroupTranslation extends Model
{
    public function questionGroup(): BelongsTo
    {
        return $this->belongsTo(QuestionGroup::class, "qg_id", "qg_id");
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, "language_code", "code");
    }
}
