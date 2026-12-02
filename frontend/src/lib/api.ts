import type {
  Answer,
  Character,
  CharacterDetail,
  GameState,
  LearnCharacterInput,
  LearnCharacterResponse,
  Pagination,
  QuestionSummary,
} from './types'

const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api').replace(/\/$/, '')

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      data &&
      typeof data === 'object' &&
      'message' in data &&
      typeof data.message === 'string'
        ? data.message
        : 'Request failed'

    throw new Error(message)
  }

  return data as T
}

export const api = {
  startGame: () => request<GameState>('/games', { method: 'POST' }),

  getGame: (id: string) => request<GameState>(`/games/${id}`),

  answer: (id: string, questionId: number, answer: Answer) =>
    request<GameState>(`/games/${id}/answers`, {
      method: 'POST',
      body: JSON.stringify({ question_id: questionId, answer }),
    }),

  guess: (id: string, characterId: number, accepted: boolean) =>
    request<GameState>(`/games/${id}/guesses/${characterId}`, {
      method: 'POST',
      body: JSON.stringify({ accepted }),
    }),

  giveUp: (id: string) => request<GameState>(`/games/${id}/give-up`, { method: 'POST' }),

  listCharacters: (search = '') => {
    const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''

    return request<Pagination<Character>>(`/characters${query}`)
  },

  getCharacter: (id: number) => request<CharacterDetail>(`/characters/${id}`),

  listQuestions: () => request<{ data: QuestionSummary[] }>('/questions'),

  learnCharacter: (input: LearnCharacterInput) =>
    request<LearnCharacterResponse>('/characters', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
}
