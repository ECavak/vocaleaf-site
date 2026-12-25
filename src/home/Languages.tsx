import type { CSSProperties } from 'react'
import type { Lang } from '../content'
import { canSpeak, speak } from '../lib/speak'
import { copy } from './copy'
import { words, type Word } from './words'

type Props = { lang: Lang; word: Word; onPick: (id: string) => void }

export default function Languages({ lang, word, onPick }: Props) {
  const t = copy[lang].languages
  return (
    <section className="languages wrap" id="languages">
      <div className="languages-head">
        <h2 data-in>{t.title}</h2>
        <p data-in>{t.lead}{canSpeak() && ` ${t.hint}`}</p>
      </div>
      <ul className="wall">
        {words.map((w, i) => (
          <li key={w.id} data-in style={{ '--i': i % 4 } as CSSProperties}>
            <button type="button" aria-pressed={w.id === word.id} onClick={() => { onPick(w.id); speak(w.term, w.voice) }}>
              <span className="wall-term" lang={w.id} dir={w.rtl ? 'rtl' : 'ltr'}>{w.term}</span>
              <span className="wall-name" lang={w.id}>{w.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
