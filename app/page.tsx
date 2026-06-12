import { Hero } from '@/components/hero'
import { Philosophy } from '@/components/philosophy'
import { Divider } from '@/components/divider'
import { About } from '@/components/about'
import { Format } from '@/components/format'
import { Telegram } from '@/components/telegram'
import { Contacts } from '@/components/contacts'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="bg-background">
      <Hero />
      <Philosophy />
      <Divider />
      <About />
      <Format />
      <Telegram />
      <Contacts />
      <SiteFooter />
    </main>
  )
}
