import type { Lang } from '../content'
import { asset } from '../lib/asset'
import { copy } from './copy'
import StoreBadge from './StoreBadge'

export default function Closing({ lang }: { lang: Lang }) {
  const t = copy[lang].closing
  return (
    <section className="closing">
      <div className="wrap closing-grid">
        <div className="closing-text">
          <h2 data-in>{t.title}</h2>
          <p className="lead" data-in>{t.lead}</p>
          <div className="closing-get" data-in>
            <StoreBadge lang={lang} />
            <figure className="qr">
              <img src={asset('art/qr.svg')} width="112" height="112" alt="" loading="lazy" />
              <figcaption>{t.scan}</figcaption>
            </figure>
          </div>
          <p className="small" data-in>{t.small}</p>
        </div>
        <img className="closing-buddy" data-in src={asset('art/mascot-cheer.webp')} width="760" height="917" alt="" loading="lazy" />
      </div>
    </section>
  )
}
