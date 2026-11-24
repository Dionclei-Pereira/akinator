<?php

namespace Tests\Feature;

use App\Models\Character;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GameApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_game_can_be_started(): void
    {
        $this->postJson('/api/games')
            ->assertCreated()
            ->assertJsonPath('status', 'playing')
            ->assertJsonStructure([
                'id',
                'status',
                'asked',
                'question' => ['id', 'label'],
            ]);
    }

    public function test_game_state_can_be_loaded(): void
    {
        $game = $this->postJson('/api/games')->json();

        $this->getJson("/api/games/{$game['id']}")
            ->assertOk()
            ->assertJsonPath('id', $game['id'])
            ->assertJsonPath('status', 'playing');
    }

    public function test_game_can_be_finished_with_an_accepted_guess(): void
    {
        $game = $this->postJson('/api/games')->json();

        for ($i = 0; $i < 25 && $game['status'] === 'playing'; $i++) {
            $game = $this->postJson("/api/games/{$game['id']}/answers", [
                'question_id' => $game['question']['id'],
                'answer' => 'yes',
            ])->assertOk()->json();
        }

        $this->assertSame('guessing', $game['status']);

        $characterId = $game['guess']['character']['id'];
        $found = Character::findOrFail($characterId)->times_found;

        $this->postJson("/api/games/{$game['id']}/guesses/{$characterId}", [
            'accepted' => true,
        ])
            ->assertOk()
            ->assertJsonPath('status', 'guessed')
            ->assertJsonPath('character.id', $characterId);

        $this->assertSame($found + 1, Character::findOrFail($characterId)->times_found);
    }

    public function test_rejected_guess_keeps_the_game_going(): void
    {
        $game = $this->postJson('/api/games')->json();

        for ($i = 0; $i < 25 && $game['status'] === 'playing'; $i++) {
            $game = $this->postJson("/api/games/{$game['id']}/answers", [
                'question_id' => $game['question']['id'],
                'answer' => 'yes',
            ])->assertOk()->json();
        }

        $this->assertSame('guessing', $game['status']);

        $characterId = $game['guess']['character']['id'];

        $game = $this->postJson("/api/games/{$game['id']}/guesses/{$characterId}", [
            'accepted' => false,
        ])->assertOk()->json();

        $this->assertContains($game['status'], ['playing', 'guessing', 'revealed']);
    }

    public function test_player_can_give_up_and_learn_a_character(): void
    {
        $game = $this->postJson('/api/games')->json();

        $game = $this->postJson("/api/games/{$game['id']}/answers", [
            'question_id' => $game['question']['id'],
            'answer' => 'yes',
        ])->assertOk()->json();

        $this->postJson("/api/games/{$game['id']}/give-up")
            ->assertOk()
            ->assertJsonPath('status', 'revealed');

        $this->postJson('/api/characters', [
            'name' => 'Personagem Teste',
            'serie' => 'Série Teste',
            'game_id' => $game['id'],
        ])
            ->assertCreated()
            ->assertJsonPath('character.name', 'Personagem Teste');

        $this->assertDatabaseHas('characters', ['name' => 'Personagem Teste']);
    }

    public function test_invalid_answer_is_rejected(): void
    {
        $game = $this->postJson('/api/games')->json();

        $this->postJson("/api/games/{$game['id']}/answers", [
            'question_id' => $game['question']['id'],
            'answer' => 'maybe',
        ])->assertStatus(422);
    }

    public function test_wrong_question_is_rejected(): void
    {
        $game = $this->postJson('/api/games')->json();

        $this->postJson("/api/games/{$game['id']}/answers", [
            'question_id' => 999999,
            'answer' => 'yes',
        ])->assertStatus(409);
    }

    public function test_characters_can_be_searched(): void
    {
        $this->getJson('/api/characters?search=Goku')
            ->assertOk()
            ->assertJsonPath('data.0.name', 'Goku');
    }

    public function test_questions_can_be_listed(): void
    {
        $this->getJson('/api/questions')
            ->assertOk()
            ->assertJsonCount(12, 'data');
    }
}
