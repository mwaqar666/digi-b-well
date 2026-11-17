<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class AttemptQuestionAnswer extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_attempt_question_answers';

    protected $primaryKey = 'aqa_id';

    const CREATED_AT = 'aqa_created_at';

    const UPDATED_AT = 'aqa_updated_at';

    const DELETED_AT = 'aqa_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['aqa_att_id', 'aqa_q_id', 'aqa_ans_id'];

    public function attempt(): BelongsTo
    {
        return $this->belongsTo(Attempt::class, 'aqa_att_id', 'att_id');
    }

    public function question(): BelongsTo
    {
        return $this->belongsTo(Question::class, 'aqa_q_id', 'q_id');
    }

    public function answer(): BelongsTo
    {
        return $this->belongsTo(Answer::class, 'aqa_ans_id', 'ans_id');
    }
}
