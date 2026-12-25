import { APP_STORE_URL, ui, type Lang } from '../content'
import { asset } from '../lib/asset'

/** Apple's own badge artwork, unaltered; its width differs per language. */
const width: Record<Lang, number> = { en: 119.66, tr: 151.29 }

export default function StoreBadge({ lang }: { lang: Lang }) {
  return (
    <a className="store-badge" href={APP_STORE_URL}>
      <img src={asset(`badges/app-store-${lang}.svg`)} width={Math.round(width[lang] * 1.5)} height="60" alt={ui[lang].appStore} />
    </a>
  )
}
