export function Divider() {
  return (
    <section className="relative flex h-[55vh] items-end overflow-hidden">
      <img
        src="/images/horses-mist.png"
        alt="Лошади на зелёных холмах в утреннем тумане"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/20" />
      <p className="relative z-10 p-6 font-serif text-lg font-light italic text-cream md:p-10">
        «Свобода возникает там, где заканчивается страх»
      </p>
    </section>
  )
}
