import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { APP_STORE_URL, EMAIL, pages, ui, type Lang, type Page } from './content'
import { copy } from './home/copy'
import Home from './home/Home'
import LangSwitch from './LangSwitch'
import LeafMark from './LeafMark'
import { reducedMotion } from './lib/motion'

// Not 'lang': the first version of the site stored English there for everyone, chosen or not.
const LANG_KEY = 'site-lang'

/** The visitor's own choice, else the first of the device's languages the site speaks, else English. */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'tr' || saved === 'en') return saved
  } catch { /* private mode */ }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag.toLowerCase().split('-')[0]
    if (base === 'tr' || base === 'en') return base
  }
  return 'en'
}

function Doc({ page }: { page: Page }) {
  return (
    <article className="doc wrap">
      <header>
        <h1>{page.title}</h1>
        {page.intro && <p className="lead">{page.intro}</p>}
      </header>
      {page.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          <div>{s.body}</div>
        </section>
      ))}
    </article>
  )
}

const sections = ['word', 'journey', 'games', 'languages'] as const

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = ui[lang]
  const p = pages[lang]
  const nav = copy[lang].nav
  const { pathname, state } = useLocation()
  const navigate = useNavigate()

  const choose = (next: Lang) => {
    setLang(next)
    try { localStorage.setItem(LANG_KEY, next) } catch { /* private mode */ }
  }

  useEffect(() => {
    const doc = pathname === '/' ? null : { '/privacy': p.privacy, '/terms': p.terms }[pathname] ?? p.support
    document.documentElement.lang = t.htmlLang
    document.title = doc ? `${doc.title} | Vocaleaf` : t.title
  }, [p, pathname, t])

  // The address bar belongs to the router (#/privacy), so sections are reached through navigation state.
  useEffect(() => {
    const target = (state as { section?: string } | null)?.section
    const el = target && document.getElementById(target)
    if (el) el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, state])

  return (
    <>
      <header className="top wrap">
        <Link to="/" className="brand" aria-label={t.home}><LeafMark /><span>Vocaleaf</span></Link>
        <nav aria-label={t.nav}>
          {sections.map((id) => (
            <a key={id} href="#/" onClick={(e) => { e.preventDefault(); navigate('/', { state: { section: id } }) }}>{nav[id]}</a>
          ))}
        </nav>
        <a className="btn" href={APP_STORE_URL}>{t.get}</a>
        <LangSwitch lang={lang} onChoose={choose} />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/privacy" element={<Doc page={p.privacy} />} />
          <Route path="/terms" element={<Doc page={p.terms} />} />
          <Route path="*" element={<Doc page={p.support} />} />
        </Routes>
      </main>
      <footer className="bottom">
        <div className="wrap">
          <p className="wordmark" aria-hidden="true">Vocaleaf</p>
          <div className="bottom-row">
            <Link to="/privacy">{t.privacy}</Link>
            <Link to="/support">{t.support}</Link>
            <Link to="/terms">{t.terms}</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>© 2026 Vocaleaf</span>
          </div>
        </div>
      </footer>
    </>
  )
}
