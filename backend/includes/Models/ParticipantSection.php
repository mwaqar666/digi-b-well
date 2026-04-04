<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class ParticipantSection extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_participant_sections";
    protected $primaryKey = "p_sec_id";

    const CREATED_AT = "p_sec_created_at";
    const UPDATED_AT = "p_sec_updated_at";
    const DELETED_AT = "p_sec_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["p_sec_p_id", "p_sec_sec_id"];

    public function participant()
    {
        return $this->belongsTo(Participant::class, "p_sec_p_id", "p_id");
    }

    public function section()
    {
        return $this->belongsTo(Section::class, "p_sec_sec_id", "sec_id");
    }

    public function questions()
    {
        return $this->hasMany(Question::class, "q_p_sec_id", "p_sec_id");
    }

    public function questionTypes()
    {
        return $this->belongsToMany(QuestionType::class, "digib_questions", "q_p_sec_id", "q_qt_id", "p_sec_id", "qt_id");
    }
}
