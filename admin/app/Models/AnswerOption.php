<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable(["value"])]
#[WithoutTimestamps]
#[Table(name: "answer_options", key: "ao_id", keyType: "int")]
class AnswerOption extends Model
{
    public const int FALSE = 1;

    public const int RATHER_FALSE = 2;

    public const int NEUTRAL = 3;

    public const int RATHER_TRUE = 4;

    public const int TRUE = 5;

    public function translations(): HasMany
    {
        return $this->hasMany(AnswerOptionTranslation::class, "ao_id", "ao_id");
    }

    public function translation(string $languageCode): HasOne
    {
        return $this->hasOne(AnswerOptionTranslation::class, "ao_id", "ao_id")->where("language_code", $languageCode);
    }
}
