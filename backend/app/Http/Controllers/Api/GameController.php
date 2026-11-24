<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Character;
use App\Models\GameSession;
use App\Models\Question;
use App\Services\GameEngine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GameController extends Controller
{
    public function store(GameEngine $engine): JsonResponse
    {
        $game = $engine->start();

        return response()->json($engine->state($game), 201);
    }

    public function show(GameSession $game, GameEngine $engine): JsonResponse
    {
        return response()->json($engine->state($game));
    }

    public function answer(Request $request, GameSession $game, GameEngine $engine): JsonResponse
    {
        $data = $request->validate([
            'question_id' => ['required', 'integer'],
            'answer' => ['required', 'in:yes,no,unknown'],
        ]);

        abort_unless($game->status === 'playing', 409, 'Game is not accepting answers.');
        abort_unless($game->current_question_id === (int) $data['question_id'], 409, 'This is not the current question.');

        $question = Question::findOrFail($data['question_id']);

        $engine->answer($game, $question, $data['answer']);

        return response()->json($engine->state($game->fresh()));
    }

    public function guess(Request $request, GameSession $game, Character $character, GameEngine $engine): JsonResponse
    {
        $request->validate([
            'accepted' => ['required', 'boolean'],
        ]);

        abort_unless($game->status === 'guessing', 409, 'Game is not waiting for a guess.');
        abort_unless($game->guessed_character_id === $character->id, 409, 'This is not the current guess.');

        $engine->feedback($game, $character, $request->boolean('accepted'));

        return response()->json($engine->state($game->fresh()));
    }

    public function giveUp(GameSession $game, GameEngine $engine): JsonResponse
    {
        abort_if(in_array($game->status, ['guessed', 'revealed'], true), 409, 'Game is already finished.');

        $engine->giveUp($game);

        return response()->json($engine->state($game->fresh()));
    }
}
