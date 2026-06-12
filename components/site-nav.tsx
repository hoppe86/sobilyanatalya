'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Подход', href: '#approach' },
  { label: 'Формат', href: '#format' },
  { label: 'Контакты', href: '#contacts' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-10">
        <a
          href="#top"
          className="text-[13px] uppercase tracking-[0.3em] text-cream"
        >
          Наталья Собыля
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-cream/80 transition-opacity hover:opacity-100 hover:text-cream"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-cream md:hidden"
          aria-label="Открыть меню"
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink/95 px-6 py-7 md:hidden">
          <div className="flex items-center justify-between">
            <span className="text-[13px] uppercase tracking-[0.3em] text-cream">
              Наталья Собыля
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-cream"
              aria-label="Закрыть меню"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
          <ul className="mt-16 flex flex-col gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl font-light italic text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
