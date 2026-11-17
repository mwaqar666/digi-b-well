<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ParticipantType extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_participant_types';

    protected $primaryKey = 'pt_id';

    const CREATED_AT = 'pt_created_at';

    const UPDATED_AT = 'pt_updated_at';

    const DELETED_AT = 'pt_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['pt_name'];

    public function sections(): BelongsToMany
    {
        return $this->belongsToMany(Section::class, 'digib_participant_type_sections', 'pts_pt_id', 'pts_sec_id', 'pt_id', 'sec_id');
    }

    public function participantTypeSections(): HasMany
    {
        return $this->hasMany(ParticipantTypeSection::class, 'pts_pt_id', 'pt_id');
    }

    public function participants(): HasMany
    {
        return $this->hasMany(Participant::class, 'p_pt_id', 'pt_id');
    }
}
