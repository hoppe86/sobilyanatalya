import { Reveal } from '@/components/reveal'

const facts = ['5+ лет практики', 'Очно Москва', 'Онлайн по всему миру']

const education = [
  {
    year: '2024',
    place: 'Московский институт психоанализа',
    detail: 'Магистр психологии',
  },
  {
    year: '2025',
    place: 'Московский институт гештальта и психодрамы',
    detail: '1 ступень',
  },
  {
    year: '2026',
    place: 'Московский институт гештальта и психодрамы',
    detail: '2 ступень',
  },
]

export function About() {
  return (
    <section id="about" className="bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-5 md:items-center md:gap-16 md:px-10">
        <Reveal className="md:col-span-2">
          <div className="overflow-hidden">
            <img
              src="/images/portrait-natalia.jpeg"
              alt="Наталья Собыля — гештальт-терапевт, психолог"
              className="aspect-[3/4] w-full object-cover grayscale"
            />
          </div>
        </Reveal>

        <Reveal className="md:col-span-3" delay={150}>
          <p className="text-[13px] uppercase tracking-[0.25em] text-cream/40">
            О терапевте
          </p>
          <h2 className="mt-5 font-serif text-4xl font-light italic text-cream">
            Наталья Собыля
          </h2>
          <p className="mt-4 text-[13px] uppercase tracking-[0.2em] text-olive">
            Гештальт-терапевт · Психолог
          </p>

          <div className="mt-8 space-y-6 text-base leading-[1.9] text-cream/85">
            <p>
              Я практикующий гештальт-терапевт, работаю индивидуально со
              взрослыми — очно в Москве и онлайн.
            </p>
            <p>
              Мой путь в терапию начался с собственного опыта изменений. Я знаю
              изнутри, как важно иметь рядом человека, который не торопит и не
              оценивает — просто остаётся в контакте.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {facts.map((fact) => (
              <span
                key={fact}
                className="border border-cream/20 px-4 py-2 text-[13px] uppercase tracking-[0.15em] text-cream/70"
              >
                {fact}
              </span>
            ))}
          </div>

          <div className="mt-12 border-t border-cream/15 pt-10">
            <p className="text-[13px] uppercase tracking-[0.25em] text-cream/40">
              Образование
            </p>
            <ul className="mt-6 space-y-6">
              {education.map((item) => (
                <li
                  key={`${item.year}-${item.detail}`}
                  className="flex flex-col gap-1 border-l border-olive/40 pl-5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-serif text-2xl font-light italic text-olive sm:w-16 sm:shrink-0">
                    {item.year}
                  </span>
                  <span className="text-base leading-relaxed text-cream/85">
                    {item.place}
                    <span className="mt-1 block text-[13px] uppercase tracking-[0.15em] text-cream/50">
                      {item.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
