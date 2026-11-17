<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Answer extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_answers';

    protected $primaryKey = 'ans_id';

    const CREATED_AT = 'ans_created_at';

    const UPDATED_AT = 'ans_updated_at';

    const DELETED_AT = 'ans_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['ans_text', 'ans_value'];

    public function attemptQuestionAnswers(): HasMany
    {
        return $this->hasMany(AttemptQuestionAnswer::class, 'aqa_ans_id', 'ans_id');
    }
}
