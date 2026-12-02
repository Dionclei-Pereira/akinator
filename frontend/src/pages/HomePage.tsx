import { Link, useNavigate } from '@tanstack/react-router'
import { ErrorBanner } from '../components/ErrorBanner'
import { useGameStore } from '../store/game'

export function HomePage() {
  const navigate = useNavigate()
  const game = useGameStore((state) => state.game)
  const loading = useGameStore((state) => state.loading)
  const error = useGameStore((state) => state.error)
  const startGame = useGameStore((state) => state.startGame)
  const reset = useGameStore((state) => state.reset)
  const clearError = useGameStore((state) => state.clearError)

  async function handleStart() {
    reset()
    await startGame()

    if (useGameStore.getState().game) {
      navigate({ to: '/game' })
    }
  }

  return (
    <div className="flex flex-col items-center gap-10 py-8 text-center">
      {error ? <ErrorBanner message={error} onClose={clearError} /> : null}

      <section className="relative isolate w-full overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 px-6 py-16 shadow-2xl shadow-indigo-950/40 sm:px-12 sm:py-20">
        <div className="absolute -top-28 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/30 blur-3xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300">
          Akinator
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Pense em um personagem.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          Responda com sim, não ou não sei. Eu faço as perguntas e tento adivinhar quem você
          escolheu.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {game ? (
            <>
              <Link
                to="/game"
                className="inline-flex items-center justify-center rounded-full bg-violet-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:bg-violet-400"
              >
                Continuar partida
              </Link>
              <button
                type="button"
                onClick={handleStart}
                disabled={loading}
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Começar de novo
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleStart}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-violet-500 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Preparando...' : 'Começar'}
            </button>
          )}
        </div>
      </section>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        <InfoCard title="Responda" text="Sim, não ou não sei." />
        <InfoCard title="Eu chuto" text="Mostro o personagem e a confiança." />
        <InfoCard title="Ensine" text="Se eu errar, você cadastra a resposta." />
      </div>
    </div>
  )
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-1 text-sm text-slate-400">{text}</p>
    </div>
  )
}
