<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class Participant extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_participants";
    protected $primaryKey = "p_id";

    const CREATED_AT = "p_created_at";
    const UPDATED_AT = "p_updated_at";
    const DELETED_AT = "p_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["p_name"];

    public function sections()
    {
        return $this->belongsToMany(Section::class, "digib_participant_sections", "p_sec_p_id", "p_sec_sec_id", "p_id", "sec_id");
    }

    public function participantSections()
    {
        return $this->hasMany(ParticipantSection::class, "p_sec_p_id", "p_id");
    }
}
