<?php

namespace DigiB\Models;

use Dbout\WpOrm\Orm\AbstractModel;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuestionAnswer extends AbstractModel
{
    use SoftDeletes;

    protected $table = "digib_question_answers";
    protected $primaryKey = "qa_id";

    const CREATED_AT = "qa_created_at";
    const UPDATED_AT = "qa_updated_at";
    const DELETED_AT = "qa_deleted_at";

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ["qa_text", "qa_value"];
}
