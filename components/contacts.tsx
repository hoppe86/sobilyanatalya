import { Reveal } from '@/components/reveal'
import { Phone, Send, MapPin, Globe } from 'lucide-react'

const contacts = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 916 990-45-33',
    href: 'tel:+79169904533',
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@NatalyaSA22',
    href: 'https://t.me/NatalyaSA22',
  },
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'Москва, м. Октябрьская (очный приём)',
  },
  {
    icon: Globe,
    label: 'Онлайн',
    value: 'Без ограничений по географии',
  },
]

export function Contacts() {
  return (
    <section id="contacts" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-10">
        <Reveal>
          <p className="text-[13px] uppercase tracking-[0.25em] text-olive">
            Запись
          </p>
          <h2 className="mt-5 font-serif text-4xl font-light italic text-moss">
            Сделайте первый шаг
          </h2>
          <p className="mt-6 max-w-md text-base leading-[1.8] text-foreground/80">
            Напишите мне в Telegram или позвоните — я отвечу на все вопросы перед
            первой встречей.
          </p>
          <a
            href="https://t.me/NatalyaSA22"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block bg-accent px-10 py-4 text-[13px] uppercase tracking-[0.2em] text-accent-foreground transition-opacity hover:opacity-90"
          >
            Написать в Telegram
          </a>
        </Reveal>

        <Reveal delay={150}>
          <ul className="space-y-8">
            {contacts.map((item) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-start gap-4">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-olive"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-olive">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              )
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="transition-opacity hover:opacity-70"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
