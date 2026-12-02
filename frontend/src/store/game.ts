import { create } from 'zustand'
import { api } from '../lib/api'
import type { Answer, GameState } from '../lib/types'

type GameStore = {
  game: GameState | null
  loading: boolean
  error: string | null
  startGame: () => Promise<void>
  answerQuestion: (questionId: number, answer: Answer) => Promise<void>
  submitGuess: (characterId: number, accepted: boolean) => Promise<void>
  giveUp: () => Promise<void>
  reset: () => void
  clearError: () => void
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Algo deu errado. Tente novamente.'
}

export const useGameStore = create<GameStore>((set, get) => ({
  game: null,
  loading: false,
  error: null,

  startGame: async () => {
    set({ loading: true, error: null })

    try {
      const game = await api.startGame()
      set({ game, loading: false })
    } catch (error) {
      set({ loading: false, error: errorMessage(error) })
    }
  },

  answerQuestion: async (questionId, answer) => {
    const game = get().game

    if (!game || game.status !== 'playing') {
      return
    }

    set({ loading: true, error: null })

    try {
      const updated = await api.answer(game.id, questionId, answer)
      set({ game: updated, loading: false })
    } catch (error) {
      set({ loading: false, error: errorMessage(error) })
    }
  },

  submitGuess: async (characterId, accepted) => {
    const game = get().game

    if (!game || game.status !== 'guessing') {
      return
    }

    set({ loading: true, error: null })

    try {
      const updated = await api.guess(game.id, characterId, accepted)
      set({ game: updated, loading: false })
    } catch (error) {
      set({ loading: false, error: errorMessage(error) })
    }
  },

  giveUp: async () => {
    const game = get().game

    if (!game || game.status === 'guessed' || game.status === 'revealed') {
      return
    }

    set({ loading: true, error: null })

    try {
      const updated = await api.giveUp(game.id)
      set({ game: updated, loading: false })
    } catch (error) {
      set({ loading: false, error: errorMessage(error) })
    }
  },

  reset: () => set({ game: null, loading: false, error: null }),

  clearError: () => set({ error: null }),
}))
