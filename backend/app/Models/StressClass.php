<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(["code", "name"])]
#[WithoutTimestamps]
#[Table(name: "stress_classes", key: "sc_id", keyType: "int")]
class StressClass extends Model
{
    public const string STRESS = "stress";

    public const string BALANCE_PROPORTIONAL = "balance-proportional";

    public const string BALANCE_LOW = "balance-low";

    public const string READINESS = "readiness";

    public function sections(): BelongsToMany
    {
        return $this->belongsToMany(Section::class, "section_stress_classes", "sc_id", "section_id", "sc_id", "section_id");
    }

    public function sectionStressClasses(): HasMany
    {
        return $this->hasMany(SectionStressClass::class, "sc_id", "sc_id");
    }
}
