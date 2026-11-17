<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[Fillable(["code"])]
#[WithoutTimestamps]
#[Table(name: "participant_types", key: "pt_id", keyType: "int")]
class ParticipantType extends Model
{
    public const string EMPLOYEE = "employee";

    public const string MANAGER = "manager";

    public function sections(): BelongsToMany
    {
        return $this->belongsToMany(Section::class, "participant_type_sections", "pt_id", "section_id", "pt_id", "section_id")->orderBy("sort_order");
    }
}
