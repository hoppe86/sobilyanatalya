import { SiteNav } from '@/components/site-nav'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hero-hills.png"
          alt="Зелёные холмы на рассвете в мягком золотом свете"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a2015]/40" />
      </div>

      <SiteNav />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-[13px] uppercase tracking-[0.25em] text-olive">
            Гештальт-терапия
          </p>
          <h1 className="mt-6 font-serif text-5xl font-light italic leading-[1.05] tracking-tight text-cream md:text-7xl">
            Пространство,
            <br />
            где можно
            <br />
            быть собой
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-cream/70">
            Индивидуальная работа с тем, что мешает жить так, как вы хотите
          </p>
          <a
            href="#contacts"
            className="mt-10 inline-block border border-cream/70 px-9 py-4 text-[13px] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-ink"
          >
            Записаться на консультацию
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-6 z-10 flex items-center gap-3 md:left-10">
        <span className="h-10 w-px bg-cream/50" />
        <span className="text-[11px] uppercase tracking-[0.25em] text-cream/60">
          Scroll
        </span>
      </div>
    </section>
  )
}
