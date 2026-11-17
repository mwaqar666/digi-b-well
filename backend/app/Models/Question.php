<?php

namespace App\Models;

use App\Models\Scopes\IsActiveScope;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\ScopedBy;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

#[ScopedBy(IsActiveScope::class)]
#[Fillable(["pt_id", "section_id", "qg_id", "sort_order", "is_active"])]
#[Table(name: "questions", key: "question_id", keyType: "int")]
class Question extends Model
{
    use SoftDeletes;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            "is_active" => "boolean",
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, "section_id", "section_id");
    }

    public function questionGroup(): BelongsTo
    {
        return $this->belongsTo(QuestionGroup::class, "qg_id", "qg_id");
    }

    public function participantType(): BelongsTo
    {
        return $this->belongsTo(ParticipantType::class, "pt_id", "pt_id");
    }

    public function translations(): HasMany
    {
        return $this->hasMany(QuestionTranslation::class, "question_id", "question_id");
    }

    public function translation(string $languageCode): HasOne
    {
        return $this->hasOne(QuestionTranslation::class, "question_id", "question_id")->where("language_code", $languageCode);
    }
}
