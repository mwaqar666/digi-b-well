<?php

namespace DigiB\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ParticipantTypeSection extends BaseModel
{
    use SoftDeletes;

    protected $table = 'digib_participant_type_sections';

    protected $primaryKey = 'pts_id';

    const CREATED_AT = 'pts_created_at';

    const UPDATED_AT = 'pts_updated_at';

    const DELETED_AT = 'pts_deleted_at';

    protected $dates = [self::CREATED_AT, self::UPDATED_AT, self::DELETED_AT];

    protected $fillable = ['pts_pt_id', 'pts_sec_id'];

    public function participantType(): BelongsTo
    {
        return $this->belongsTo(ParticipantType::class, 'pts_pt_id', 'pt_id');
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'pts_sec_id', 'sec_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class, 'q_pts_id', 'pts_id');
    }

    public function questionTypes(): BelongsToMany
    {
        return $this->belongsToMany(QuestionType::class, 'digib_questions', 'q_pts_id', 'q_qt_id', 'pts_id', 'qt_id');
    }
}
