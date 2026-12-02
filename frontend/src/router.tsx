import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import { CharacterPage } from './pages/CharacterPage'
import { CharactersPage } from './pages/CharactersPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { LearnPage } from './pages/LearnPage'

const navLinkClass =
  'rounded-full px-4 py-2 text-slate-300 transition hover:bg-white/5 hover:text-white'

function RootLayout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="text-lg font-semibold tracking-tight text-white">
            Akinator
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <Link
              to="/game"
              className={navLinkClass}
              activeProps={{ className: 'bg-white/10 text-white' }}
            >
              Jogar
            </Link>
            <Link
              to="/characters"
              className={navLinkClass}
              activeProps={{ className: 'bg-white/10 text-white' }}
            >
              Personagens
            </Link>
            <Link
              to="/learn"
              className={navLinkClass}
              activeProps={{ className: 'bg-white/10 text-white' }}
            >
              Aprender
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

const rootRoute = createRootRoute({ component: RootLayout })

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
