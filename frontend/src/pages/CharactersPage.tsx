import { Link } from '@tanstack/react-router'

export function CharactersPage() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
      <h1 className="text-2xl font-semibold text-white">Personagens</h1>
      <p className="mt-2 text-slate-400">A lista de personagens entra em breve.</p>
      <Link to="/" className="mt-6 inline-flex text-sm text-violet-300 transition hover:text-white">
        Voltar
      </Link>
    </section>
  )
}
