import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { CharacterAvatar } from '../components/CharacterAvatar'
import { ErrorBanner } from '../components/ErrorBanner'
import { Spinner } from '../components/Spinner'
import { api } from '../lib/api'
import type { Character } from '../lib/types'

export function CharactersPage() {
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [characters, setCharacters] = useState<Character[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    setLoading(true)

    api
      .listCharacters(query)
      .then((response) => {
        if (!active) return

        setCharacters(response.data)
        setTotal(response.total)
        setError(null)
      })
      .catch((requestError: unknown) => {
        if (!active) return

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível carregar os personagens.',
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery(search)
  }

  function handleClear() {
    setSearch('')
    setQuery('')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Personagens</h1>
          <p className="mt-2 text-slate-400">
            {total} {total === 1 ? 'personagem cadastrado' : 'personagens cadastrados'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full flex-wrap gap-2 sm:max-w-sm sm:flex-nowrap">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nome ou série"
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60"
          />
          <button
            type="submit"
            className="rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            Buscar
          </button>
          {query ? (
            <button
              type="button"
              onClick={handleClear}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              Limpar
            </button>
          ) : null}
        </form>
      </div>

      {error ? <ErrorBanner message={error} onClose={() => setError(null)} /> : null}

      {loading ? (
        <Spinner label="Carregando personagens..." />
      ) : characters.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-slate-400">
          Nenhum personagem encontrado.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <Link
              key={character.id}
              to="/characters/$characterId"
              params={{ characterId: String(character.id) }}
              className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-violet-400/40 hover:bg-white/10"
            >
              <div className="flex items-center gap-4">
                <CharacterAvatar character={character} />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{character.name}</p>
                  <p className="truncate text-sm text-slate-400">{character.serie}</p>
                </div>
              </div>

              {character.description ? (
                <p className="line-clamp-2 text-sm text-slate-400">{character.description}</p>
              ) : null}

              <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
                <span>
                  {character.times_found}{' '}
                  {character.times_found === 1 ? 'acerto' : 'acertos'}
                </span>
                <span className="text-violet-300 transition group-hover:text-white">
                  Ver detalhes
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
