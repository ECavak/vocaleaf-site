import { ui, type Lang } from './content'

const options: { id: Lang; name: string }[] = [
  { id: 'tr', name: 'Türkçe' },
  { id: 'en', name: 'English' },
]

/** Both languages side by side, the current one filled. */
export default function LangSwitch({ lang, onChoose }: { lang: Lang; onChoose: (lang: Lang) => void }) {
  return (
    <div className="lang-switch" role="group" aria-label={ui[lang].language}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15ZM2.700 10h14.600M10 2.500c2.200 2 3.300 4.500 3.300 7.500s-1.100 5.500-3.300 7.500c-2.200-2-3.300-4.500-3.300-7.500S7.800 4.500 10 2.500Z" /></svg>
      {options.map((o) => (
        <button key={o.id} type="button" lang={o.id} aria-label={o.name} aria-pressed={o.id === lang} onClick={() => onChoose(o.id)}>
          <span className="lang-name">{o.name}</span>
          <span className="lang-code">{o.id.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}
