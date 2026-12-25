import { useEffect, useState } from 'react'
import type { Lang } from '../content'
import LeafMark from '../LeafMark'
import type { Word } from './words'

/** The visitor's own clock, so the phone on the page shows the time it really is. */
function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 5000)
    return () => clearInterval(id)
  }, [])
  return now
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function LockScreen({ word, lang, label }: { word: Word; lang: Lang; label: string }) {
  const now = useNow()
  const date = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(now)
  return (
    <div className="phone" data-ui role="img" aria-label={`${label}: ${word.term}, ${word.meaning[lang]}`}>
      <div className="phone-screen" aria-hidden="true">
        {/* A new key restarts the rustle each time the word changes. */}
        <LeafMark key={word.id} className="wallpaper" />
        <span className="island" />
        <p className="lock-date">{date}</p>
        <p className="lock-time">{pad(now.getHours())}:{pad(now.getMinutes())}</p>
        <div className="lock-widget" key={`w-${word.id}`} dir={word.rtl ? 'rtl' : 'ltr'}>
          <p className="lock-term" lang={word.id}>{word.term}</p>
          <p className="lock-pron">{word.pron}</p>
          <p className="lock-meaning" dir="ltr">n. {word.meaning[lang]}</p>
        </div>
      </div>
    </div>
  )
}
