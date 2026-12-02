import { useNavigate } from '@tanstack/react-router'
import { CharacterAvatar } from '../components/CharacterAvatar'
import { ErrorBanner } from '../components/ErrorBanner'
import { Spinner } from '../components/Spinner'
import type { Answer, Character, Guess, Question } from '../lib/types'
import { useGameStore } from '../store/game'

export function GamePage() {
  const navigate = useNavigate()
  const game = useGameStore((state) => state.game)
  const loading = useGameStore((state) => state.loading)
  const error = useGameStore((state) => state.error)
  const startGame = useGameStore((state) => state.startGame)
  const answerQuestion = useGameStore((state) => state.answerQuestion)
  const submitGuess = useGameStore((state) => state.submitGuess)
  const giveUp = useGameStore((state) => state.giveUp)
  const reset = useGameStore((state) => state.reset)
  const clearError = useGameStore((state) => state.clearError)

  async function handleStart() {
    reset()
    await startGame()
  }

  function handleRestart() {
    reset()
    navigate({ to: '/' })
  }

  if (!game) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 py-16 text-center">
        {error ? <ErrorBanner message={error} onClose={clearError} /> : null}
        {loading ? (
          <Spinner label="Preparando a partida..." />
        ) : (
          <>
            <h1 className="text-3xl font-semibold text-white">Nenhuma partida ativa</h1>
            <p className="text-slate-400">Comece um jogo para eu tentar adivinhar seu personagem.</p>
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center justify-center rounded-full bg-violet-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Começar
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {error ? <ErrorBanner message={error} onClose={clearError} /> : null}

      {game.status === 'playing' && game.question ? (
        <QuestionCard
          question={game.question}
          asked={game.asked}
          maxQuestions={game.max_questions}
          loading={loading}
          onAnswer={(answer) => answerQuestion(game.question!.id, answer)}
          onGiveUp={giveUp}
        />
      ) : null}

      {game.status === 'guessing' && game.guess ? (
        <GuessCard
          guess={game.guess}
          alternatives={game.alternatives}
          loading={loading}
          onGuess={(accepted) => submitGuess(game.guess!.character.id, accepted)}
          onGiveUp={giveUp}
        />
      ) : null}

      {game.status === 'guessed' && game.character ? (
        <GuessedCard character={game.character} onRestart={handleRestart} />
      ) : null}

      {game.status === 'revealed' ? (
        <RevealCard
          suggestions={game.suggestions}
          onLearn={() => navigate({ to: '/learn' })}
          onRestart={handleRestart}
        />
      ) : null}
    </div>
  )
}

type QuestionCardProps = {
  question: Question
  asked: number
  maxQuestions: number
  loading: boolean
  onAnswer: (answer: Answer) => void
  onGiveUp: () => void
}

function QuestionCard({
  question,
  asked,
  maxQuestions,
  loading,
  onAnswer,
  onGiveUp,
}: QuestionCardProps) {
  const progress = maxQuestions > 0 ? Math.min(100, Math.round((asked / maxQuestions) * 100)) : 0

  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-indigo-950/30 sm:p-10">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
        <span>Pergunta {asked + 1}</span>
        <span>
          {asked}/{maxQuestions}
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-violet-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h1 className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {question.label}
      </h1>
      <p className="mt-3 text-slate-400">Escolha a resposta que mais se aproxima.</p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <AnswerButton
          label="Sim"
          hint="Tenho certeza"
          tone="yes"
          disabled={loading}
          onClick={() => onAnswer('yes')}
        />
        <AnswerButton
          label="Não"
          hint="Não é ele"
          tone="no"
          disabled={loading}
          onClick={() => onAnswer('no')}
        />
        <AnswerButton
          label="Não sei"
          hint="Talvez"
          tone="unknown"
          disabled={loading}
          onClick={() => onAnswer('unknown')}
        />
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGiveUp}
          disabled={loading}
          className="text-sm text-slate-500 transition hover:text-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Desistir
        </button>
        {loading ? <span className="text-xs text-violet-300">Pensando...</span> : null}
      </div>
    </section>
  )
}

type AnswerButtonProps = {
  label: string
  hint: string
  tone: 'yes' | 'no' | 'unknown'
  disabled: boolean
  onClick: () => void
}

function AnswerButton({ label, hint, tone, disabled, onClick }: AnswerButtonProps) {
  const tones = {
    yes: 'hover:border-emerald-400/50 hover:bg-emerald-500/10',
    no: 'hover:border-rose-400/50 hover:bg-rose-500/10',
    unknown: 'hover:border-slate-400/50 hover:bg-white/10',
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-5 text-left transition disabled:cursor-not-allowed disabled:opacity-60 ${tones[tone]}`}
    >
      <span className="block text-lg font-semibold text-white">{label}</span>
      <span className="mt-1 block text-xs text-slate-400">{hint}</span>
    </button>
  )
}

type GuessCardProps = {
  guess: Guess
  alternatives: Guess[]
  loading: boolean
  onGuess: (accepted: boolean) => void
  onGiveUp: () => void
}

function GuessCard({ guess, alternatives, loading, onGuess, onGiveUp }: GuessCardProps) {
  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-6 text-center shadow-2xl shadow-indigo-950/30 sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
        Eu acho que é...
      </p>

      <div className="mt-8 flex flex-col items-center gap-4">
        <CharacterAvatar character={guess.character} size="lg" />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {guess.character.name}
          </h1>
          <p className="mt-1 text-slate-400">{guess.character.serie}</p>
          <p className="mt-3 text-sm text-violet-300">
            {Math.round(guess.confidence * 100)}% de confiança
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onGuess(true)}
          disabled={loading}
          className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Acertou!
        </button>
        <button
          type="button"
          onClick={() => onGuess(false)}
          disabled={loading}
          className="rounded-full border border-rose-400/30 px-6 py-3 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Não é
        </button>
      </div>

      {alternatives.length > 0 ? (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Outras possibilidades</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {alternatives.map((item) => (
              <span
                key={item.character.id}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
              >
                {item.character.name} · {Math.round(item.confidence * 100)}%
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onGiveUp}
          disabled={loading}
          className="text-sm text-slate-500 transition hover:text-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Desistir
        </button>
        {loading ? <span className="text-xs text-violet-300">Pensando...</span> : null}
      </div>
    </section>
  )
}

type GuessedCardProps = {
  character: Character
  onRestart: () => void
}

function GuessedCard({ character, onRestart }: GuessedCardProps) {
  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-emerald-400/20 bg-emerald-500/5 p-6 text-center shadow-2xl shadow-emerald-950/20 sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
        Acertou!
      </p>

      <div className="mt-8 flex flex-col items-center gap-4">
        <CharacterAvatar character={character} size="lg" />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {character.name}
          </h1>
          <p className="mt-1 text-slate-400">{character.serie}</p>
        </div>
      </div>

      {character.description ? (
        <p className="mx-auto mt-6 max-w-md text-slate-300">{character.description}</p>
      ) : null}

      <p className="mt-4 text-sm text-slate-400">
        Já acertei esse personagem {character.times_found}{' '}
        {character.times_found === 1 ? 'vez' : 'vezes'}.
      </p>

      <button
        type="button"
        onClick={onRestart}
        className="mt-8 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
      >
        Jogar de novo
      </button>
    </section>
  )
}

type RevealCardProps = {
  suggestions: Guess[]
  onLearn: () => void
  onRestart: () => void
}

function RevealCard({ suggestions, onLearn, onRestart }: RevealCardProps) {
  return (
    <section className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-indigo-950/30 sm:p-10">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
          Não consegui adivinhar
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Quem era?
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          Me ensine o personagem para eu acertar na próxima.
        </p>
      </div>

      {suggestions.length > 0 ? (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {suggestions.map((item) => (
            <div
              key={item.character.id}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/30 p-3 text-left"
            >
              <CharacterAvatar character={item.character} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{item.character.name}</p>
                <p className="truncate text-xs text-slate-400">{item.character.serie}</p>
              </div>
              <span className="ml-auto text-xs text-violet-300">
                {Math.round(item.confidence * 100)}%
              </span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onLearn}
          className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          Ensinar personagem
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
        >
          Jogar de novo
        </button>
      </div>
    </section>
  )
}
