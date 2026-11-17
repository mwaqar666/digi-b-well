<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class AttemptStatus extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_attempt_statuses';

    protected $primaryKey = 'as_id';

    const CREATED_AT = 'as_created_at';

    const UPDATED_AT = 'as_updated_at';

    const DELETED_AT = 'as_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['as_name'];

    public function attempts(): HasMany
    {
        return $this->hasMany(Attempt::class, 'att_as_id', 'as_id');
    }
}
