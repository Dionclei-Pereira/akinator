<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Character;
use App\Models\CharacterAnswer;
use App\Models\GameSession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CharacterController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $search = trim((string) $request->query('search', ''));

        $characters = Character::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('serie', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('times_found')
            ->orderBy('name')
            ->paginate(20);

        return response()->json($characters);
    }

    public function show(Character $character): JsonResponse
    {
        $character->load(['characterAnswers.question']);

        return response()->json([
            'character' => $this->characterItem($character),
            'answers' => $character->characterAnswers->map(fn (CharacterAnswer $answer) => [
                'question_id' => $answer->question_id,
                'label' => $answer->question?->label,
                'answer' => $answer->answer === null ? 'unknown' : ($answer->answer ? 'yes' : 'no'),
            ])->values(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'serie' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'string', 'max:2048'],
            'game_id' => ['nullable', 'uuid', 'exists:game_sessions,uuid'],
            'answers' => ['required_without:game_id', 'array'],
            'answers.*.question_id' => ['required', 'integer', 'exists:questions,id'],
            'answers.*.answer' => ['required', 'in:yes,no,unknown'],
        ]);

        $game = isset($data['game_id'])
            ? GameSession::where('uuid', $data['game_id'])->firstOrFail()
            : null;

        $answers = $game !== null
            ? $game->answers()->pluck('answer', 'question_id')->all()
            : collect($data['answers'])
                ->mapWithKeys(fn (array $answer) => [$answer['question_id'] => $answer['answer']])
                ->all();

        $character = Character::firstOrCreate(
            ['name' => $data['name'], 'serie' => $data['serie'] ?? 'unknown'],
            [
                'description' => $data['description'] ?? null,
                'image' => $data['image'] ?? null,
            ]
        );

        foreach ($answers as $questionId => $answer) {
            CharacterAnswer::updateOrCreate(
                ['character_id' => $character->id, 'question_id' => $questionId],
                ['answer' => $answer === 'unknown' ? null : $answer === 'yes']
            );
        }

        if ($game !== null) {
            $game->update([
                'status' => 'revealed',
                'current_question_id' => null,
                'guessed_character_id' => $character->id,
            ]);
        }

        return response()->json([
            'character' => $this->characterItem($character->fresh()),
            'answers' => count($answers),
        ], 201);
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
