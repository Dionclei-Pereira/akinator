import { Link } from '@tanstack/react-router'

export function CharacterPage() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
      <h1 className="text-2xl font-semibold text-white">Personagem</h1>
      <p className="mt-2 text-slate-400">Os detalhes do personagem entram em breve.</p>
      <Link
        to="/characters"
        className="mt-6 inline-flex text-sm text-violet-300 transition hover:text-white"
      >
        Voltar
      </Link>
    </section>
  )
}
