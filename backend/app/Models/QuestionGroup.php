<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable(["code", "sort_order"])]
#[WithoutTimestamps]
#[Table(name: "question_groups", key: "qg_id", keyType: "int")]
class QuestionGroup extends Model
{
    public const string DEMAND = "demand";

    public const string RESOURCE = "resource";

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class, "qg_id", "qg_id")->orderBy("sort_order");
    }

    public function translations(): HasMany
    {
        return $this->hasMany(QuestionGroupTranslation::class, "qg_id", "qg_id");
    }

    public function translation(string $languageCode): HasOne
    {
        return $this->hasOne(QuestionGroupTranslation::class, "qg_id", "qg_id")->where("language_code", $languageCode);
    }
}
