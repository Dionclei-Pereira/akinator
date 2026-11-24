<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GameSession extends Model
{
    protected $fillable = [
        'uuid',
        'status',
        'questions_asked',
        'current_question_id',
        'guessed_character_id',
        'excluded_character_ids',
    ];

    protected function casts(): array
    {
        return [
            'excluded_character_ids' => 'array',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function answers(): HasMany
    {
        return $this->hasMany(GameAnswer::class);
    }

    public function currentQuestion(): BelongsTo
    {
        return $this->belongsTo(Question::class, 'current_question_id');
    }

    public function guessedCharacter(): BelongsTo
    {
        return $this->belongsTo(Character::class, 'guessed_character_id');
    }
}
