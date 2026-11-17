<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuestionLang extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_question_langs';

    protected $primaryKey = 'ql_id';

    const CREATED_AT = 'ql_created_at';

    const UPDATED_AT = 'ql_updated_at';

    const DELETED_AT = 'ql_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['ql_q_id', 'ql_lang_id', 'ql_question_text'];

    public function question(): BelongsTo
    {
        return $this->belongsTo(Question::class, 'ql_q_id', 'q_id');
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, 'ql_lang_id', 'lang_id');
    }
}
