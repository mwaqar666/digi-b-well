<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["question_id", "language_code", "body"])]
#[WithoutTimestamps]
#[Table(name: "question_translations", key: "qt_id", keyType: "int")]
class QuestionTranslation extends Model
{
    public function question(): BelongsTo
    {
        return $this->belongsTo(Question::class, "question_id", "question_id");
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, "language_code", "code");
    }
}
