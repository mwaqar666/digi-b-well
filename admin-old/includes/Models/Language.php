<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Language extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_languages';

    protected $primaryKey = 'lang_id';

    const CREATED_AT = 'lang_created_at';

    const UPDATED_AT = 'lang_updated_at';

    const DELETED_AT = 'lang_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['lang_name', 'lang_symbol'];

    public function questionLanguages(): HasMany
    {
        return $this->hasMany(QuestionLang::class, 'ql_lang_id', 'lang_id');
    }

    public function questions(): BelongsToMany
    {
        return $this->belongsToMany(Question::class, 'digib_question_langs', 'ql_lang_id', 'ql_q_id', 'lang_id', 'q_id');
    }
}
