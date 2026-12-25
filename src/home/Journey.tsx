import type { Lang } from '../content'
import { asset } from '../lib/asset'
import { useProgress } from '../lib/motion'
import { copy } from './copy'

export default function Journey({ lang }: { lang: Lang }) {
  const t = copy[lang].journey
  const ref = useProgress<HTMLElement>('through')
  return (
    <section className="journey" id="journey" ref={ref}>
      <img className="isle isle-far" src={asset('art/island-c.svg')} width="200" height="250" alt="" loading="lazy" />
      <img className="isle isle-mid" src={asset('art/island-b.svg')} width="220" height="270" alt="" loading="lazy" />
      <div className="wrap journey-grid">
        <div className="journey-text">
          <h2 data-in>{t.title}</h2>
          <p data-in>{t.lead}</p>
          <p data-in>{t.today}</p>
          <div className="isle-home" data-in>
            <img className="buddy" src={asset('art/mascot-wave.webp')} width="760" height="839" alt="" loading="lazy" />
            <img className="ground" src={asset('art/island-a.svg')} width="220" height="290" alt="" loading="lazy" />
          </div>
        </div>
        <div className="journey-phones">
          <div className="shot shot-journey" data-in><img src={asset(`screens/journey-${lang}.webp`)} width="800" height="1738" alt={t.journeyAlt} loading="lazy" /></div>
          <div className="shot shot-today" data-in><img src={asset(`screens/today-${lang}.webp`)} width="800" height="1738" alt={t.todayAlt} loading="lazy" /></div>
        </div>
      </div>
    </section>
  )
}
