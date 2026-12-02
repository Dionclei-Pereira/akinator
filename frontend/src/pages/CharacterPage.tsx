import { Link, useParams } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { CharacterAvatar } from '../components/CharacterAvatar'
import { ErrorBanner } from '../components/ErrorBanner'
import { Spinner } from '../components/Spinner'
import { api } from '../lib/api'
import type { Answer, CharacterDetail } from '../lib/types'

const answerLabels: Record<Answer, string> = {
  yes: 'Sim',
  no: 'Não',
  unknown: 'Não sei',
}

const answerClasses: Record<Answer, string> = {
  yes: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200',
  no: 'border-rose-400/20 bg-rose-500/10 text-rose-200',
  unknown: 'border-white/10 bg-white/5 text-slate-300',
}

export function CharacterPage() {
  const { characterId } = useParams({ from: '/characters/$characterId' })
  const [detail, setDetail] = useState<CharacterDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const id = Number(characterId)

    if (!Number.isInteger(id) || id <= 0) {
      setError('Personagem inválido.')
      setLoading(false)

      return
    }

    setLoading(true)

    api
      .getCharacter(id)
      .then((response) => {
        if (!active) return

        setDetail(response)
        setError(null)
      })
      .catch((requestError: unknown) => {
        if (!active) return

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível carregar o personagem.',
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [characterId])

  if (loading) {
    return <Spinner label="Carregando personagem..." />
  }

  if (error || !detail) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorBanner
          message={error ?? 'Personagem não encontrado.'}
          onClose={() => setError(null)}
        />
        <Link
          to="/characters"
          className="text-sm text-violet-300 transition hover:text-white"
        >
          Voltar para personagens
        </Link>
      </div>
    )
  }

  const { character, answers } = detail

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <Link to="/characters" className="text-sm text-violet-300 transition hover:text-white">
        Voltar para personagens
      </Link>

      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-indigo-950/30 sm:p-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <CharacterAvatar character={character} size="lg" />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">{character.name}</h1>
            <p className="mt-1 text-slate-400">{character.serie}</p>
            {character.description ? (
              <p className="mt-3 text-slate-300">{character.description}</p>
            ) : null}
            <p className="mt-3 text-sm text-violet-300">
              {character.times_found}{' '}
              {character.times_found === 1 ? 'acerto registrado' : 'acertos registrados'}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">Respostas conhecidas</h2>
          <span className="text-sm text-slate-500">{answers.length}</span>
        </div>

        {answers.length === 0 ? (
          <p className="mt-4 text-sm text-slate-400">Sem respostas cadastradas.</p>
        ) : (
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {answers.map((answer) => (
              <div
                key={answer.question_id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/30 px-4 py-3"
              >
                <span className="text-sm text-slate-300">
                  {answer.label ?? `Pergunta ${answer.question_id}`}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-3 py-1 text-xs ${answerClasses[answer.answer]}`}
                >
                  {answerLabels[answer.answer]}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
