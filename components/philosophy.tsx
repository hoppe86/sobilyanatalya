import { Reveal } from '@/components/reveal'

const values = [
  'Безоценочное присутствие',
  'Опора на телесный и эмоциональный опыт',
  'Уважение к вашему темпу',
]

export function Philosophy() {
  return (
    <section
      id="approach"
      className="flex min-h-[80vh] items-center bg-background py-24 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-5 md:gap-16 md:px-10">
        <Reveal className="md:col-span-2">
          <p className="text-[13px] uppercase tracking-[0.25em] text-olive">
            Подход
          </p>
          <p className="mt-8 font-serif text-3xl font-light italic leading-snug text-moss md:text-4xl">
            «Гештальт — это не метод исправления человека, а пространство для
            встречи с собой»
          </p>
          <span className="mt-8 block h-px w-16 bg-mist" />
          <p className="mt-6 text-[13px] uppercase tracking-[0.2em] text-foreground/60">
            Наталья Собыля
          </p>
        </Reveal>

        <Reveal className="md:col-span-3" delay={150}>
          <div className="space-y-6 text-base leading-[1.8] text-foreground/90">
            <p>
              Гештальт-терапия — это живой контакт, а не анализ прошлого. В нашей
              работе важно то, что происходит прямо сейчас: в теле, в отношениях,
              в том, как вы чувствуете и реагируете.
            </p>
            <p>
              Я работаю с теми, кто чувствует застревание в тревоге, сложностях в
              отношениях, потере себя — и хочет не просто понять причины, но
              почувствовать изменения.
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {values.map((value) => (
              <li
                key={value}
                className="border-l-2 border-olive pl-5 text-base text-foreground/80"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
