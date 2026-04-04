<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuestionType extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_question_types";
    protected $primaryKey = "qt_id";

    const CREATED_AT = "qt_created_at";
    const UPDATED_AT = "qt_updated_at";
    const DELETED_AT = "qt_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["qt_name"];

    public function questions()
    {
        return $this->hasMany(Question::class, "q_qt_id", "qt_id");
    }

    public function participantSections()
    {
        return $this->belongsToMany(ParticipantSection::class, "digib_questions", "q_qt_id", "q_p_sec_id", "qt_id", "p_sec_id");
    }
}
