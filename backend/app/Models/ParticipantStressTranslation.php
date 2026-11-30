<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Attributes\WithoutTimestamps;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(["ps_id", "language_code", "body"])]
#[WithoutTimestamps]
#[Table(name: "participant_stress_translations", key: "pst_id", keyType: "int")]
class ParticipantStressTranslation extends Model
{
    public function participantStress(): BelongsTo
    {
        return $this->belongsTo(ParticipantStress::class, "ps_id", "ps_id");
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, "language_code", "code");
    }
}
