type ErrorBannerProps = {
  message: string
  onClose?: () => void
}

export function ErrorBanner({ message, onClose }: ErrorBannerProps) {
  return (
    <div className="flex w-full items-start justify-between gap-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-left text-sm text-rose-100">
      <p>{message}</p>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 text-rose-200/70 transition hover:text-white"
        >
          Fechar
        </button>
      ) : null}
    </div>
  )
}
