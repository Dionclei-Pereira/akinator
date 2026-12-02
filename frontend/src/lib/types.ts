export type Answer = 'yes' | 'no' | 'unknown'

export type GameStatus = 'playing' | 'guessing' | 'guessed' | 'revealed'

export type Question = {
  id: number
  label: string
}

export type Character = {
  id: number
  name: string
  description: string | null
  serie: string
  image: string | null
  times_found: number
}

export type Guess = {
  character: Character
  confidence: number
}

export type GameState = {
  id: string
  status: GameStatus
  asked: number
  max_questions: number
  question: Question | null
  guess: Guess | null
  alternatives: Guess[]
  suggestions: Guess[]
  character: Character | null
}

export type CharacterAnswer = {
  question_id: number
  label: string | null
  answer: Answer
}

export type CharacterDetail = {
  character: Character
  answers: CharacterAnswer[]
}

export type QuestionSummary = Question & {
  weight: number
}

export type Pagination<T> = {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export type LearnCharacterInput = {
  name: string
  serie?: string
  description?: string
  image?: string
  game_id?: string
  answers?: { question_id: number; answer: Answer }[]
}

export type LearnCharacterResponse = {
  character: Character
  answers: number
}
