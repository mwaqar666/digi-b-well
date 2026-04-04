<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuestionLang extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_question_langs";
    protected $primaryKey = "ql_id";

    const CREATED_AT = "ql_created_at";
    const UPDATED_AT = "ql_updated_at";
    const DELETED_AT = "ql_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["ql_q_id", "ql_lang_id", "ql_question_text"];

    public function question()
    {
        return $this->belongsTo(Question::class, "ql_q_id", "q_id");
    }

    public function language()
    {
        return $this->belongsTo(Language::class, "ql_lang_id", "lang_id");
    }
}
