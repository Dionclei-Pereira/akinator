<?php

namespace Database\Seeders;

use App\Models\Character;
use App\Models\CharacterAnswer;
use App\Models\Question;
use Illuminate\Database\Seeder;

class CharacterSeeder extends Seeder
{
    public function run(): void
    {
        $questions = Question::pluck('id', 'label');

        $characters = [
            [
                'name' => 'Goku',
                'serie' => 'Dragon Ball',
                'description' => 'Saiyajin criado na Terra.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => true,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Naruto',
                'serie' => 'Naruto',
                'description' => 'Ninja da Vila da Folha.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => true,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Luffy',
                'serie' => 'One Piece',
                'description' => 'Capitão dos Chapéus de Palha.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => true,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Zoro',
                'serie' => 'One Piece',
                'description' => 'Espadachim dos Chapéus de Palha.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => true,
                    'Usa espada?' => true,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Batman',
                'serie' => 'DC',
                'description' => 'Herói de Gotham City.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => false,
                    'É da Marvel?' => false,
                    'É da DC?' => true,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Superman',
                'serie' => 'DC',
                'description' => 'Herói de Krypton.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => true,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Wonder Woman',
                'serie' => 'DC',
                'description' => 'Princesa das Amazonas.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => true,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => true,
                    'É de anime?' => false,
                    'Usa espada?' => true,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Spider-Man',
                'serie' => 'Marvel',
                'description' => 'Herói de Nova York.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => true,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Iron Man',
                'serie' => 'Marvel',
                'description' => 'Bilionário com armadura.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => false,
                    'É da Marvel?' => true,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Thor',
                'serie' => 'Marvel',
                'description' => 'Deus do Trovão.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => true,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => true,
                ],
            ],
            [
                'name' => 'Pikachu',
                'serie' => 'Pokémon',
                'description' => 'Pokémon elétrico.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => true,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => true,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Darth Vader',
                'serie' => 'Star Wars',
                'description' => 'Lorde Sith.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => true,
                    'É vilão?' => true,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Harry Potter',
                'serie' => 'Harry Potter',
                'description' => 'Estudante de Hogwarts.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => false,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => true,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Elsa',
                'serie' => 'Frozen',
                'description' => 'Rainha de Arendelle.',
                'answers' => [
                    'É humano?' => true,
                    'É mulher?' => true,
                    'Tem superpoderes?' => true,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => true,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Mickey Mouse',
                'serie' => 'Disney',
                'description' => 'Rato da Disney.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => false,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => true,
                    'Voa?' => false,
                    'Tem superforça?' => false,
                ],
            ],
            [
                'name' => 'Shrek',
                'serie' => 'Shrek',
                'description' => 'Ogro do pântano.',
                'answers' => [
                    'É humano?' => false,
                    'É mulher?' => false,
                    'Tem superpoderes?' => false,
                    'É da Marvel?' => false,
                    'É da DC?' => false,
                    'É de anime?' => false,
                    'Usa espada?' => false,
                    'É vilão?' => false,
                    'Usa capa?' => false,
                    'É um animal?' => false,
                    'Voa?' => false,
                    'Tem superforça?' => true,
                ],
            ],
        ];

        foreach ($characters as $data) {
            $character = Character::firstOrCreate(
                ['name' => $data['name'], 'serie' => $data['serie']],
                ['description' => $data['description']]
            );

            foreach ($data['answers'] as $label => $answer) {
                $questionId = $questions->get($label);

                if ($questionId === null) {
                    continue;
                }

                CharacterAnswer::updateOrCreate(
                    ['character_id' => $character->id, 'question_id' => $questionId],
                    ['answer' => $answer]
                );
            }
        }
    }
}
