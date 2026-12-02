import { Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { CharacterAvatar } from '../components/CharacterAvatar'
import { ErrorBanner } from '../components/ErrorBanner'
import { api } from '../lib/api'
import type { Character } from '../lib/types'
import { useGameStore } from '../store/game'

const inputClass =
  'w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60'

export function LearnPage() {
  const navigate = useNavigate()
  const game = useGameStore((state) => state.game)
  const reset = useGameStore((state) => state.reset)
  const [name, setName] = useState('')
  const [serie, setSerie] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<Character | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) {
      setError('Informe o nome do personagem.')
      return
    }

    setSaving(true)
    setError(null)

    try {
      const response = await api.learnCharacter({
        name: name.trim(),
        serie: serie.trim() || undefined,
        description: description.trim() || undefined,
        image: image.trim() || undefined,
        game_id: game?.id,
      })

      setCreated(response.character)
      reset()
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Não foi possível salvar o personagem.',
      )
    } finally {
      setSaving(false)
    }
  }

  if (created) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        <section className="rounded-[2rem] border border-emerald-400/20 bg-emerald-500/5 p-8 text-center shadow-2xl shadow-emerald-950/20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Personagem salvo
          </p>
          <div className="mt-6 flex flex-col items-center gap-4">
            <CharacterAvatar character={created} size="lg" />
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white">{created.name}</h1>
              <p className="mt-1 text-slate-400">{created.serie}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/characters/$characterId"
              params={{ characterId: String(created.id) }}
              className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              Ver personagem
            </Link>
            <button
              type="button"
              onClick={() => navigate({ to: '/' })}
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              Voltar ao início
            </button>
          </div>
        </section>
      </div>
    )
  }

  if (!game) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-5 py-16 text-center">
        <h1 className="text-3xl font-semibold text-white">Nenhuma partida para ensinar</h1>
        <p className="max-w-md text-slate-400">
          Jogue uma partida e desista para usar as respostas dadas no cadastro do personagem.
        </p>
        <Link
          to="/game"
          className="rounded-full bg-violet-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          Ir para o jogo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Ensinar personagem</h1>
        <p className="mt-2 text-slate-400">
          {game.asked > 0
            ? `Vou usar as ${game.asked} ${game.asked === 1 ? 'resposta' : 'respostas'} desta partida para aprender quem era.`
            : 'Esta partida ainda não tem respostas. O personagem será salvo sem respostas.'}
        </p>
      </div>

      {error ? <ErrorBanner message={error} onClose={() => setError(null)} /> : null}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-indigo-950/30 sm:p-8"
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-200">Nome</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex.: Goku"
            required
            maxLength={255}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-200">Série</span>
          <input
            value={serie}
            onChange={(event) => setSerie(event.target.value)}
            placeholder="Ex.: Dragon Ball"
            maxLength={255}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-200">Descrição</span>
          <input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Uma frase sobre o personagem"
            maxLength={255}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-200">Imagem</span>
          <input
            value={image}
            onChange={(event) => setImage(event.target.value)}
            placeholder="https://..."
            maxLength={2048}
            className={inputClass}
          />
        </label>

        <div className="flex flex-col justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate({ to: '/game' })}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
          >
            Voltar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Salvando...' : 'Salvar personagem'}
          </button>
        </div>
      </form>
    </div>
  )
}
