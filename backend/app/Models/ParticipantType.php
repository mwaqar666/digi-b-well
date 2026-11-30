<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(["code", "name", "description"])]
#[WithoutTimestamps]
#[Table(name: "participant_types", key: "pt_id", keyType: "int")]
class ParticipantType extends Model
{
    public const string EMPLOYEE = "employee";

    public const string LEADER = "leader";

    public function sections(): BelongsToMany
    {
        return $this->belongsToMany(Section::class, "participant_type_sections", "pt_id", "section_id", "pt_id", "section_id")->orderBy("sort_order");
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class, "pt_id", "pt_id")->orderBy("sort_order");
    }

    public function participantStresses(): HasMany
    {
        return $this->hasMany(ParticipantStress::class, "pt_id", "pt_id");
    }
}
