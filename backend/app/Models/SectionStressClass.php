<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(["sc_id", "section_id"])]
#[WithoutTimestamps]
#[Table(name: "section_stress_classes", key: "ssc_id", keyType: "int")]
class SectionStressClass extends Model
{
    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, "section_id", "section_id");
    }

    public function stressClass(): BelongsTo
    {
        return $this->belongsTo(StressClass::class, "sc_id", "sc_id");
    }

    public function participantStresses(): HasMany
    {
        return $this->hasMany(ParticipantStress::class, "ssc_id", "ssc_id");
    }
}
