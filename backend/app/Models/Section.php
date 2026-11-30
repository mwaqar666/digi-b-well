<?php

namespace App\Models;

use App\Models\Scopes\IsActiveScope;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\ScopedBy;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

#[ScopedBy(IsActiveScope::class)]
#[Fillable(["code", "sort_order", "is_active"])]
#[Table(name: "sections", key: "section_id", keyType: "int")]
class Section extends Model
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

    public function participantTypes(): BelongsToMany
    {
        return $this->belongsToMany(ParticipantType::class, "participant_type_sections", "section_id", "pt_id", "section_id", "pt_id");
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class, "section_id", "section_id")->orderBy("sort_order");
    }

    public function translations(): HasMany
    {
        return $this->hasMany(SectionTranslation::class, "section_id", "section_id");
    }

    public function translation(string $languageCode): HasOne
    {
        return $this->hasOne(SectionTranslation::class, "section_id", "section_id")->where("language_code", $languageCode);
    }

    public function stressClasses(): BelongsToMany
    {
        return $this->belongsToMany(StressClass::class, "section_stress_classes", "section_id", "sc_id", "section_id", "sc_id");
    }

    public function sectionStressClasses(): HasMany
    {
        return $this->hasMany(SectionStressClass::class, "section_id", "section_id");
    }
}
