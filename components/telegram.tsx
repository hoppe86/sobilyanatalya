import { Reveal } from '@/components/reveal'
import { ArrowRight } from 'lucide-react'

export function Telegram() {
  return (
    <section className="bg-moss py-24 text-cream md:py-32">
      <Reveal className="mx-auto max-w-2xl px-6 text-center md:px-10">
        <p className="text-[13px] uppercase tracking-[0.25em] text-cream/60">
          Читайте в Telegram
        </p>
        <h2 className="mt-5 font-serif text-3xl font-light italic text-cream md:text-4xl">
          Рождение из детства
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-[1.8] text-cream/80">
          Канал о детских травмах, психологии отношений и пути к себе. Личный
          взгляд практикующего терапевта.
        </p>
        <a
          href="https://t.me/rodomizdetstapsi"
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 border border-cream/70 px-9 py-4 text-[13px] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-moss"
        >
          Перейти в канал
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </Reveal>
    </section>
  )
}
