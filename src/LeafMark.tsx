/** The two-leaf V of the app icon ("Sprout V"), from the geometry in the app's icon script. */
type Point = [number, number]

function leaf(tip: Point, right: number, left: number, shoulder: number, taper: number, rib: { width: number; reach: number; start: number }) {
  const base: Point = [512, 800]
  const len = Math.hypot(tip[0] - base[0], tip[1] - base[1])
  const ux = (tip[0] - base[0]) / len
  const uy = (tip[1] - base[1]) / len
  const at = (along: number, across: number) =>
    `${(base[0] + ux * along * len - uy * across * len).toFixed(1)} ${(base[1] + uy * along * len + ux * across * len).toFixed(1)}`
  const half = (rib.width / 2 / len) * 1.33
  const bend = ((right - left) / 2) * 0.75
  const span = rib.reach - rib.start
  const a = rib.start + 0.15 * span
  const b = rib.start + 0.5 * span
  return (
    `M${at(0, 0)}C${at(shoulder, right)} ${at(taper, right)} ${at(1, 0)}C${at(taper, -left)} ${at(shoulder, -left)} ${at(0, 0)}Z` +
    `M${at(rib.start, 0)}C${at(a, bend + half)} ${at(b, bend + half)} ${at(rib.reach, 0)}C${at(b, bend - half)} ${at(a, bend - half)} ${at(rib.start, 0)}Z`
  )
}

const heavy = leaf([226, 258], 0.235, 0.18, 0.2, 0.64, { width: 17, reach: 0.82, start: 0.14 })
const light = leaf([806, 286], 0.12, 0.165, 0.22, 0.64, { width: 13, reach: 0.8, start: 0.18 })

export default function LeafMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="216 248 600 562" aria-hidden="true" fillRule="evenodd">
      <path className="leaf-light" d={light} />
      <path className="leaf-heavy" d={heavy} />
    </svg>
  )
}
