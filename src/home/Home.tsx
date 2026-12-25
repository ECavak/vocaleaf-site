import { useEffect, useState } from 'react'
import type { Lang } from '../content'
import { reducedMotion, useReveals } from '../lib/motion'
import Closing from './Closing'
import Games from './Games'
import Hero from './Hero'
import InsideWord from './InsideWord'
import Journey from './Journey'
import Languages from './Languages'
import { words } from './words'

const STEP_MS = 3000

/** The language the page is "learning". It walks through the list once while the hero is in view, until the visitor picks one. */
function useLearning(lang: Lang) {
  const [index, setIndex] = useState(0)
  const [walking, setWalking] = useState(() => !reducedMotion())

  useEffect(() => {
    if (!walking) return
    let steps = 0
    const id = setInterval(() => {
      if (document.hidden || scrollY > innerHeight * 0.6) return
      if (++steps >= words.length) return setWalking(false)
      setIndex((i) => {
        const next = (i + 1) % words.length
        // The reader's own language would show a definition instead of a translation; leave it to a deliberate pick.
        return words[next].id === lang ? (next + 1) % words.length : next
      })
    }, STEP_MS)
    return () => clearInterval(id)
  }, [walking, lang])

  const pick = (id: string) => {
    setWalking(false)
    setIndex(words.findIndex((w) => w.id === id))
  }
  return { word: words[index], pick }
}

export default function Home({ lang }: { lang: Lang }) {
  const { word, pick } = useLearning(lang)
  useReveals(lang)
  return (
    <>
      <Hero lang={lang} word={word} onPick={pick} />
      <InsideWord lang={lang} word={word} />
      <Journey lang={lang} />
      <Games lang={lang} />
      <Languages lang={lang} word={word} onPick={pick} />
      <Closing lang={lang} />
    </>
  )
}
