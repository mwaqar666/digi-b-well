<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class Question extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_questions";
    protected $primaryKey = "q_id";

    const CREATED_AT = "q_created_at";
    const UPDATED_AT = "q_updated_at";
    const DELETED_AT = "q_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["q_qt_id", "q_p_sec_id"];

    public function questionType()
    {
        return $this->belongsTo(QuestionType::class, "q_qt_id", "qt_id");
    }

    public function participantSection()
    {
        return $this->belongsTo(ParticipantSection::class, "q_p_sec_id", "p_sec_id");
    }

    public function questionLanguages()
    {
        return $this->hasMany(QuestionLang::class, "ql_q_id", "q_id");
    }

    public function languages()
    {
        return $this->belongsToMany(Language::class, "digib_question_langs", "ql_q_id", "ql_lang_id", "q_id", "lang_id");
    }
}
