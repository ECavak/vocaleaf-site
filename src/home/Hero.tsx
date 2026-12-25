import type { Lang } from '../content'
import { copy } from './copy'
import LockScreen from './LockScreen'
import StoreBadge from './StoreBadge'
import { words, type Word } from './words'

type Props = { lang: Lang; word: Word; onPick: (id: string) => void }

export default function Hero({ lang, word, onPick }: Props) {
  const t = copy[lang].hero
  return (
    <section className="hero wrap">
      <div className="hero-text">
        <h1>
          {t.title.map((line, i) => (
            <span className="line" key={line} style={{ '--i': i } as React.CSSProperties}><span>{line} </span></span>
          ))}
        </h1>
        <p className="lead">{t.lead}</p>
        <StoreBadge lang={lang} />
      </div>
      <div className="hero-phone"><LockScreen word={word} lang={lang} label={t.phone} /></div>
      <div className="picker">
        <p id="pick">{t.pick}</p>
        <div className="picker-list" role="radiogroup" aria-labelledby="pick">
          {words.map((w) => (
            <label key={w.id} lang={w.id}>
              <input type="radio" name="learning" value={w.id} checked={w.id === word.id} onChange={() => onPick(w.id)} />
              <span>{w.name}</span>
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}
