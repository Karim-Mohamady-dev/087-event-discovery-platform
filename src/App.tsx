import { useEffect, useState } from 'react'
import { Clock, MapPin } from '@phosphor-icons/react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Ticket = { day: string; month: string; name: string; venue: string; time: string; price: string; tag: string }
type Event = { name: string; venue: string; time: string; price: string; photo: string }
type Item = { title: string; text: string }
type Stat = { value: string; label: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '087-lang'
const COOKIE = '087-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }

  const tickets = list<Ticket>('tickets.items')
  const events = list<Event>('list.items')
  const stats = list<Stat>('stats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#week', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Gather" nav={nav} />
      <main>
        <section className="warm border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:py-24">
            <div>
              <p className="mono text-accent">{t('hero.eyebrow')}</p>
              <h1 className="mt-4 text-4xl leading-[1.02] sm:text-5xl lg:text-[3.6rem]">{t('hero.title')}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t('hero.subtitle')}</p>
              <div className="mt-7"><LeadForm t={t} list={list} email={lead.email} setEmail={lead.setEmail} error={lead.error} sent={lead.sent} submit={lead.submit} id="email-hero" label={t('form.button')} /></div>
              <p className="mono mt-3 text-muted">{t('hero.proof')}</p>
              <div className="mt-7 flex items-center gap-3">
                <img src="/photos/hero-crowd.jpg" alt={t('hero.photoAlt')} className="h-14 w-20 rounded-[var(--radius)] object-cover" loading="lazy" />
                <p className="text-sm text-muted">{t('hero.trust')} · {t('hero.caption')}</p>
              </div>
            </div>

            <div id="week" className="space-y-3">
              <p className="mono text-accent">{t('tickets.label')}</p>
              {tickets.map((k) => (
                <article key={k.name} className="flex items-stretch overflow-hidden rounded-[var(--radius)] border border-line bg-panel">
                  <div className="flex w-20 shrink-0 flex-col items-center justify-center border-e border-dashed border-line bg-accent/5 py-4">
                    <span className="text-2xl font-extrabold leading-none text-accent">{k.day}</span>
                    <span className="mono mt-1 text-muted">{k.month}</span>
                  </div>
                  <div className="min-w-0 flex-1 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold">{k.name}</h3>
                        <p className="mono mt-1 flex items-center gap-1 truncate text-muted"><MapPin size={12} />{k.venue}</p>
                      </div>
                      <span className="mono shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-accent">{k.tag}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="mono flex items-center gap-1 text-muted"><Clock size={12} />{k.time}</p>
                      <p className="text-sm font-semibold text-accent">{k.price}</p>
                    </div>
                  </div>
                </article>
              ))}
              <p className="text-xs text-muted">{t('misc.demo')}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('list.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('list.title')}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <article key={e.name} className="overflow-hidden rounded-[var(--radius)] border border-line bg-panel">
                <img src={`/photos/${e.photo}`} alt={e.name} className="h-40 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="text-sm font-semibold">{e.name}</h3>
                  <p className="mono mt-1 text-muted">{e.venue}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="mono text-muted">{e.time}</p>
                    <p className="text-sm font-semibold text-accent">{e.price}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-panel py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-accent sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mono mx-auto max-w-6xl px-5 pt-4 text-muted">{t('stats.note')}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mono text-accent">{t('problem.eyebrow')}</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{t('problem.title')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{t('problem.text')}</p>
            </div>
            <div className="space-y-3">
              {problems.map((p) => (
                <div key={p.title} className="rounded-[var(--radius)] border border-line bg-panel p-5">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('features.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="rounded-[var(--radius)] border border-line bg-paper p-5">
                  <h3 className="text-base font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('steps.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius)] border border-line bg-panel p-5">
                <span className="mono text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('social.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.name} className="rounded-[var(--radius)] border border-line bg-paper p-5">
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <img src={`/photos/${q.avatar}`} alt="" className="size-9 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm font-semibold">{q.name}</p>
                      <p className="mono text-muted">{q.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-night.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Gather" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}
