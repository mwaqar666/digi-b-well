<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class Section extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_sections";
    protected $primaryKey = "sec_id";

    const CREATED_AT = "sec_created_at";
    const UPDATED_AT = "sec_updated_at";
    const DELETED_AT = "sec_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["sec_name"];

    public function participants()
    {
        return $this->belongsToMany(Participant::class, "digib_participant_sections", "p_sec_sec_id", "p_sec_p_id", "sec_id", "p_id");
    }

    public function participantSections()
    {
        return $this->hasMany(ParticipantSection::class, "p_sec_sec_id", "sec_id");
    }
}
