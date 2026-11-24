<?php

namespace App\Services;

use App\Models\Character;
use App\Models\GameSession;
use App\Models\Question;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class GameEngine
{
    private const MAX_QUESTIONS = 20;

    private const CONFIDENCE = 0.85;

    private const MARGIN = 0.25;

    private const ERROR = 0.05;

    public function start(): GameSession
    {
        return DB::transaction(function () {
            $game = GameSession::create([
                'uuid' => (string) Str::uuid(),
                'status' => 'playing',
            ]);

            $this->askNext($game);

            return $game->fresh();
        });
    }

    public function answer(GameSession $game, Question $question, string $answer): GameSession
    {
        return DB::transaction(function () use ($game, $question, $answer) {
            $game->answers()->create([
                'question_id' => $question->id,
                'answer' => $answer,
            ]);

            $game->increment('questions_asked');
            $game->update(['current_question_id' => null]);
            $game->refresh();

            $this->askNext($game);

            return $game->fresh();
        });
    }

    public function feedback(GameSession $game, Character $character, bool $accepted): GameSession
    {
        return DB::transaction(function () use ($game, $character, $accepted) {
            if ($accepted) {
                $character->increment('times_found');
                $game->update([
                    'status' => 'guessed',
                    'guessed_character_id' => $character->id,
                ]);

                return $game->fresh();
            }

            $excluded = $game->excluded_character_ids ?? [];

            if (! in_array($character->id, $excluded, true)) {
                $excluded[] = $character->id;
            }

            $game->update([
                'status' => 'playing',
                'guessed_character_id' => null,
                'excluded_character_ids' => $excluded,
            ]);
            $game->refresh();

            $this->askNext($game);

            return $game->fresh();
        });
    }

    public function giveUp(GameSession $game): GameSession
    {
        $game->update([
            'status' => 'revealed',
            'current_question_id' => null,
            'guessed_character_id' => null,
        ]);

        return $game->fresh();
    }

    public function state(GameSession $game): array
    {
        $game->load(['currentQuestion', 'guessedCharacter']);

        $rank = $this->rank($game);
        $guess = null;
        $alternatives = [];
        $suggestions = [];
        $character = null;

        if ($game->status === 'guessing' && $rank !== []) {
            $guess = $this->guessItem($rank[0]);
            $alternatives = array_map(
                fn (array $item) => $this->guessItem($item),
                array_slice($rank, 1, 3)
            );
        }

        if ($game->status === 'revealed') {
            $suggestions = array_map(
                fn (array $item) => $this->guessItem($item),
                array_slice($rank, 0, 5)
            );
        }

        if ($game->status === 'guessed' && $game->guessedCharacter !== null) {
            $character = $this->characterItem($game->guessedCharacter);
        }

        return [
            'id' => $game->uuid,
            'status' => $game->status,
            'asked' => $game->questions_asked,
            'max_questions' => self::MAX_QUESTIONS,
            'question' => $game->currentQuestion !== null
                ? ['id' => $game->currentQuestion->id, 'label' => $game->currentQuestion->label]
                : null,
            'guess' => $guess,
            'alternatives' => $alternatives,
            'suggestions' => $suggestions,
            'character' => $character,
        ];
    }

    private function askNext(GameSession $game): void
    {
        $rank = $this->rank($game);

        if ($this->shouldGuess($game, $rank)) {
            $this->setGuess($game, $rank);

            return;
        }

        $question = $this->nextQuestion($game, $rank);

        if ($question === null) {
            $this->setGuess($game, $rank);

            return;
        }

        $game->update([
            'status' => 'playing',
            'current_question_id' => $question->id,
        ]);
    }

    private function shouldGuess(GameSession $game, array $rank): bool
    {
        if ($rank === []) {
            return false;
        }

        if (count($rank) === 1) {
            return true;
        }

        if ($game->questions_asked >= self::MAX_QUESTIONS) {
            return true;
        }

        $top = $rank[0]['probability'];
        $second = $rank[1]['probability'];

        return $top >= self::CONFIDENCE && ($top - $second) >= self::MARGIN;
    }

    private function setGuess(GameSession $game, array $rank): void
    {
        if ($rank === []) {
            $game->update([
                'status' => 'revealed',
                'current_question_id' => null,
                'guessed_character_id' => null,
            ]);

            return;
        }

        $game->update([
            'status' => 'guessing',
            'current_question_id' => null,
            'guessed_character_id' => $rank[0]['character']->id,
        ]);
    }

    private function nextQuestion(GameSession $game, array $rank): ?Question
    {
        if (count($rank) <= 1) {
            return null;
        }

        $answered = $game->answers()->pluck('question_id')->all();
        $questions = Question::whereNotIn('id', $answered)->get();

        if ($questions->isEmpty()) {
            return null;
        }

        $knowledge = $this->knowledgeMatrix($rank);
        $base = $this->entropy($rank);
        $best = null;
        $bestGain = 0.0001;

        foreach ($questions as $question) {
            $gain = $this->informationGain($question, $rank, $knowledge, $base);

            if ($gain > $bestGain) {
                $bestGain = $gain;
                $best = $question;
            }
        }

        return $best;
    }

    private function rank(GameSession $game): array
    {
        $characters = Character::with('characterAnswers')->get();
        $questions = Question::all()->keyBy('id');
        $answers = $game->answers()->pluck('answer', 'question_id');
        $excluded = $game->excluded_character_ids ?? [];
        $scores = [];

        foreach ($characters as $character) {
            if (in_array($character->id, $excluded, true)) {
                continue;
            }

            $knowledge = $character->characterAnswers->pluck('answer', 'question_id');
            $score = 0.0;

            foreach ($answers as $questionId => $answer) {
                $question = $questions->get($questionId);

                if ($question === null) {
                    continue;
                }

                $yes = $answer === 'yes' ? 1.0 : ($answer === 'no' ? 0.0 : 0.5);
                $known = $knowledge->get($questionId);
                $likelihood = $known === null ? 0.5 : ($known ? $yes : 1 - $yes);
                $likelihood = self::ERROR + (1 - 2 * self::ERROR) * $likelihood;

                $score += $question->weight * log($likelihood);
            }

            $scores[] = [
                'character' => $character,
                'score' => $score,
            ];
        }

        if ($scores === []) {
            return [];
        }

        $max = max(array_column($scores, 'score'));
        $total = 0.0;

        foreach ($scores as &$item) {
            $item['probability'] = exp($item['score'] - $max);
            $total += $item['probability'];
        }
        unset($item);

        foreach ($scores as &$item) {
            $item['probability'] /= $total;
        }
        unset($item);

        usort($scores, fn (array $a, array $b) => $b['probability'] <=> $a['probability']);

        return $scores;
    }

    private function knowledgeMatrix(array $rank): array
    {
        $matrix = [];

        foreach ($rank as $item) {
            foreach ($item['character']->characterAnswers as $answer) {
                $matrix[$answer->question_id][$item['character']->id] = $answer->answer;
            }
        }

        return $matrix;
    }

    private function informationGain(Question $question, array $rank, array $knowledge, float $base): float
    {
        $expected = 0.0;

        foreach ([1.0, 0.0] as $yes) {
            $answerProbability = 0.0;
            $posterior = [];

            foreach ($rank as $item) {
                $character = $item['character'];
                $known = $knowledge[$question->id][$character->id] ?? null;
                $likelihood = $known === null ? 0.5 : ($known ? $yes : 1 - $yes);
                $likelihood = self::ERROR + (1 - 2 * self::ERROR) * $likelihood;
                $weight = $item['probability'] * $likelihood;

                $answerProbability += $weight;
                $posterior[] = [
                    'character' => $character,
                    'probability' => $weight,
                ];
            }

            if ($answerProbability <= 0) {
                continue;
            }

            $total = array_sum(array_column($posterior, 'probability'));

            if ($total <= 0) {
                continue;
            }

            foreach ($posterior as &$item) {
                $item['probability'] /= $total;
            }
            unset($item);

            $expected += $answerProbability * $this->entropy($posterior);
        }

        return $base - $expected;
    }

    private function entropy(array $rank): float
    {
        $entropy = 0.0;

        foreach ($rank as $item) {
            $probability = $item['probability'];

            if ($probability > 0) {
                $entropy -= $probability * log($probability, 2);
            }
        }

        return $entropy;
    }

    private function guessItem(array $item): array
    {
        return [
            'character' => $this->characterItem($item['character']),
            'confidence' => round($item['probability'], 2),
        ];
    }

    private function characterItem(Character $character): array
    {
        return [
            'id' => $character->id,
            'name' => $character->name,
            'description' => $character->description,
            'serie' => $character->serie,
            'image' => $character->image,
            'times_found' => $character->times_found,
        ];
    }
}
