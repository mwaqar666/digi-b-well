<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Section extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_sections';

    protected $primaryKey = 'sec_id';

    const CREATED_AT = 'sec_created_at';

    const UPDATED_AT = 'sec_updated_at';

    const DELETED_AT = 'sec_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['sec_name'];

    public function participantTypes(): BelongsToMany
    {
        return $this->belongsToMany(ParticipantType::class, 'digib_participant_type_sections', 'pts_sec_id', 'pts_pt_id', 'sec_id', 'pt_id');
    }

    public function participantTypeSections(): HasMany
    {
        return $this->hasMany(ParticipantTypeSection::class, 'pts_sec_id', 'sec_id');
    }
}
