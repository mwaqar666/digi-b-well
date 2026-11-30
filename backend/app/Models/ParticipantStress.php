<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["pt_id", "ssc_id"])]
#[WithoutTimestamps]
#[Table(name: "participant_stress", key: "ps_id", keyType: "int")]
class ParticipantStress extends Model
{
    public function participantType(): BelongsTo
    {
        return $this->belongsTo(ParticipantType::class, "pt_id", "pt_id");
    }

    public function sectionStressClass(): BelongsTo
    {
        return $this->belongsTo(SectionStressClass::class, "ssc_id", "ssc_id");
    }
}
