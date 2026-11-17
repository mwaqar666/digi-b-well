<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class QuestionType extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_question_types';

    protected $primaryKey = 'qt_id';

    const CREATED_AT = 'qt_created_at';

    const UPDATED_AT = 'qt_updated_at';

    const DELETED_AT = 'qt_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['qt_name'];

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class, 'q_qt_id', 'qt_id');
    }

    public function participantTypeSections(): BelongsToMany
    {
        return $this->belongsToMany(ParticipantTypeSection::class, 'digib_questions', 'q_qt_id', 'q_pts_id', 'qt_id', 'pts_id');
    }
}
