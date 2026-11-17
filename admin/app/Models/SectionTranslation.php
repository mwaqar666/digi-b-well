<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["section_id", "language_code", "title", "description"])]
#[WithoutTimestamps]
#[Table(name: "section_translations", key: "st_id", keyType: "int")]
class SectionTranslation extends Model
{
    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, "section_id", "section_id");
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, "language_code", "code");
    }
}
