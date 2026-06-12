import { Reveal } from '@/components/reveal'
import { Building2, Monitor, Sprout } from 'lucide-react'

const cards = [
  {
    icon: Building2,
    title: 'Очно в Москве',
    text: 'Принимаю у метро Октябрьская. Уютный кабинет в центре города.',
  },
  {
    icon: Monitor,
    title: 'Онлайн',
    text: 'Работаю со всеми, кто говорит по-русски, где бы вы ни находились.',
  },
  {
    icon: Sprout,
    title: 'Первая сессия',
    text: 'Знакомство, ваш запрос, понимание, подходим ли мы друг другу. Без обязательств.',
  },
]

export function Format() {
  return (
    <section id="format" className="bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <Reveal className="text-center">
          <p className="text-[13px] uppercase tracking-[0.25em] text-olive">
            Формат и условия
          </p>
          <h2 className="mt-5 font-serif text-4xl font-light italic text-moss">
            Как проходит работа
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <Reveal key={card.title} delay={i * 120}>
                <div className="group h-full border border-mist p-8 transition-colors hover:bg-muted">
                  <Icon
                    className="h-7 w-7 text-olive"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <h3 className="mt-6 font-serif text-2xl font-light text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.8] text-foreground/75">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
