import type { CSSProperties } from 'react'
import type { Lang } from '../content'
import { useProgress } from '../lib/motion'
import { canSpeak, speak } from '../lib/speak'
import { copy } from './copy'
import type { Word } from './words'

/** Rough width of a term in ems, so the longest ones shrink to fit one line. */
const ems = (term: string) => [...term].reduce((sum, c) => sum + (/[\u3000-\u9fff\uac00-\ud7af]/.test(c) ? 1 : 0.56), 0)

export default function InsideWord({ lang, word }: { lang: Lang; word: Word }) {
  const t = copy[lang].word
  const ref = useProgress<HTMLElement>('pinned')
  return (
    <section className="inside" id="word" ref={ref}>
      <div className="inside-stage wrap">
        <div className="inside-head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <p className="giant" key={word.id} lang={word.id} dir={word.rtl ? 'rtl' : 'ltr'} style={{ '--ems': ems(word.term) } as CSSProperties}>
          <span>{word.term}</span>
        </p>
        <dl className="parts">
          <div className="part" style={{ '--at': 0.08 } as CSSProperties}>
            <dt>{t.sound}</dt>
            <dd>{word.pron}</dd>
            {canSpeak() && (
              <dd><button type="button" className="listen" onClick={() => speak(word.term, word.voice)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3L10.500 4v12L6 12.500H3zM13 7a4 4 0 0 1 0 6M15 4.500a7.500 7.500 0 0 1 0 11" /></svg>
                {t.listen}
              </button></dd>
            )}
          </div>
          <div className="part" style={{ '--at': 0.32 } as CSSProperties}>
            <dt>{t.meaning}</dt>
            <dd>{word.meaning[lang]}</dd>
            <dd className="aside">{t.noun}, {word.level}</dd>
          </div>
          <div className="part part-wide" style={{ '--at': 0.56 } as CSSProperties}>
            <dt>{t.sentence}</dt>
            <dd className="sentence" lang={word.id} dir={word.rtl ? 'rtl' : 'ltr'}>{word.example}</dd>
            {word.translation[lang] && <dd className="aside">{word.translation[lang]}</dd>}
          </div>
        </dl>
      </div>
    </section>
  )
}
