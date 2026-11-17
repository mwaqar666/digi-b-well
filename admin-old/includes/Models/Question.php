<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Question extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_questions';

    protected $primaryKey = 'q_id';

    const CREATED_AT = 'q_created_at';

    const UPDATED_AT = 'q_updated_at';

    const DELETED_AT = 'q_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['q_qt_id', 'q_pts_id'];

    public function questionType(): BelongsTo
    {
        return $this->belongsTo(QuestionType::class, 'q_qt_id', 'qt_id');
    }

    public function participantTypeSection(): BelongsTo
    {
        return $this->belongsTo(ParticipantTypeSection::class, 'q_pts_id', 'pts_id');
    }

    public function questionLanguages(): HasMany
    {
        return $this->hasMany(QuestionLang::class, 'ql_q_id', 'q_id');
    }

    public function languages(): BelongsToMany
    {
        return $this->belongsToMany(Language::class, 'digib_question_langs', 'ql_q_id', 'ql_lang_id', 'q_id', 'lang_id');
    }

    public function attemptQuestionAnswers(): HasMany
    {
        return $this->hasMany(AttemptQuestionAnswer::class, 'aqa_q_id', 'q_id');
    }
}
