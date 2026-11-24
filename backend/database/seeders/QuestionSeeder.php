<?php

namespace Database\Seeders;

use App\Models\Question;
use Illuminate\Database\Seeder;

class QuestionSeeder extends Seeder
{
    public function run(): void
    {
        $questions = [
            ['label' => 'É humano?', 'weight' => 2],
            ['label' => 'É mulher?', 'weight' => 1],
            ['label' => 'Tem superpoderes?', 'weight' => 2],
            ['label' => 'É da Marvel?', 'weight' => 1],
            ['label' => 'É da DC?', 'weight' => 1],
            ['label' => 'É de anime?', 'weight' => 1],
            ['label' => 'Usa espada?', 'weight' => 1],
            ['label' => 'É vilão?', 'weight' => 1],
            ['label' => 'Usa capa?', 'weight' => 1],
            ['label' => 'É um animal?', 'weight' => 1],
            ['label' => 'Voa?', 'weight' => 1],
            ['label' => 'Tem superforça?', 'weight' => 1],
        ];

        foreach ($questions as $question) {
            Question::firstOrCreate(
                ['label' => $question['label']],
                ['weight' => $question['weight']]
            );
        }
    }
}
