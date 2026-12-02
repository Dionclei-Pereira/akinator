import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { CharacterPage } from './pages/CharacterPage'
import { CharactersPage } from './pages/CharactersPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { LearnPage } from './pages/LearnPage'

const navLinkClass =
  'rounded-full px-2 py-2 text-xs text-slate-300 transition hover:bg-white/5 hover:text-white sm:px-4 sm:text-sm'
const activeNavLinkClass = `${navLinkClass} bg-white/10 text-white`

function RootLayout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link to="/" className="text-base font-semibold tracking-tight text-white sm:text-lg">
            Akinator
          </Link>
          <nav className="flex items-center gap-0.5 sm:gap-1">
            <Link to="/game" className={navLinkClass} activeProps={{ className: activeNavLinkClass }}>
              Jogar
            </Link>
            <Link
              to="/characters"
              className={navLinkClass}
              activeProps={{ className: activeNavLinkClass }}
            >
              Personagens
            </Link>
            <Link
              to="/learn"
              className={navLinkClass}
              activeProps={{ className: activeNavLinkClass }}
            >
              Aprender
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  )
}

function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-white">Página não encontrada</h1>
      <p className="mt-2 text-slate-400">O endereço que você tentou acessar não existe.</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
      >
        Voltar ao início
      </Link>
    </div>
  )
}

function RootError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : 'Tente novamente em instantes.'

  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-300">Erro</p>
      <h1 className="mt-4 text-3xl font-semibold text-white">Algo deu errado</h1>
      <p className="mt-2 text-slate-400">{message}</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
      >
        Voltar ao início
      </Link>
    </div>
  )
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
  errorComponent: RootError,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game',
  component: GamePage,
})

const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/characters',
  component: CharactersPage,
})

const characterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/characters/$characterId',
  component: CharacterPage,
})

const learnRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/learn',
  component: LearnPage,
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  gameRoute,
  charactersRoute,
  characterRoute,
  learnRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
