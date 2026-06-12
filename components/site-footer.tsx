export function SiteFooter() {
  return (
    <footer className="bg-ink py-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <p className="text-[12px] uppercase tracking-[0.15em] text-cream/40">
          Наталья Собыля · Гештальт-терапевт · © 2025
        </p>
        <div className="flex gap-6">
          <a
            href="https://t.me/NatalyaSA22"
            target="_blank"
            rel="noreferrer"
            className="text-[12px] text-cream/50 transition-opacity hover:opacity-100 hover:text-cream"
          >
            Telegram
          </a>
          <a
            href="https://t.me/rodomizdetstapsi"
            target="_blank"
            rel="noreferrer"
            className="text-[12px] text-cream/50 transition-opacity hover:opacity-100 hover:text-cream"
          >
            Канал
          </a>
          <a
            href="tel:+79169904533"
            className="text-[12px] text-cream/50 transition-opacity hover:opacity-100 hover:text-cream"
          >
            Телефон
          </a>
        </div>
      </div>
    </footer>
  )
}
