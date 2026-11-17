<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Attempt extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_attempts';

    protected $primaryKey = 'att_id';

    const CREATED_AT = 'att_created_at';

    const UPDATED_AT = 'att_updated_at';

    const DELETED_AT = 'att_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT, 'att_completed_at'];

    protected $fillable = ['att_p_id', 'att_as_id', 'att_completed_at'];

    public function participant(): BelongsTo
    {
        return $this->belongsTo(Participant::class, 'att_p_id', 'p_id');
    }

    public function status(): BelongsTo
    {
        return $this->belongsTo(AttemptStatus::class, 'att_as_id', 'as_id');
    }

    public function attemptQuestionAnswers(): HasMany
    {
        return $this->hasMany(AttemptQuestionAnswer::class, 'aqa_att_id', 'att_id');
    }
}
