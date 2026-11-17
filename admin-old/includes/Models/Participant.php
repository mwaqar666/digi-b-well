<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Participant extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_participants';

    protected $primaryKey = 'p_id';

    const CREATED_AT = 'p_created_at';

    const UPDATED_AT = 'p_updated_at';

    const DELETED_AT = 'p_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['p_pt_id', 'p_name'];

    public function participantType(): BelongsTo
    {
        return $this->belongsTo(ParticipantType::class, 'p_pt_id', 'pt_id');
    }

    public function attempts(): HasMany
    {
        return $this->hasMany(Attempt::class, 'att_p_id', 'p_id');
    }
}
