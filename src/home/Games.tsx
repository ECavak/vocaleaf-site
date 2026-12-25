import type { CSSProperties } from 'react'
import type { Lang } from '../content'
import { asset } from '../lib/asset'
import { useProgress } from '../lib/motion'
import { copy } from './copy'

export default function Games({ lang }: { lang: Lang }) {
  const t = copy[lang].games
  const ref = useProgress<HTMLElement>('through')
  return (
    <section className="games" id="games" ref={ref}>
      <div className="wrap">
        <div className="games-head">
          <h2 data-in>{t.title}</h2>
          <p data-in>{t.lead}</p>
        </div>
        <ul className="games-list">
          {t.items.map((g, i) => (
            <li key={g.art} data-in style={{ '--i': i } as CSSProperties}>
              <img src={asset(`art/${g.art}.svg`)} width="92" height="92" alt="" loading="lazy" />
              <h3>{g.name}</h3>
              <p>{g.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
