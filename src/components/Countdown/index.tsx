import { wedding } from '../../config/wedding'
import { useCountdown } from '../../hooks/useCountdown'
export default function Countdown() {
  const c = wedding.countdown, t = useCountdown(c.target)
  const units: [string, number][] = [['Days', t.days], ['Hours', t.hours], ['Minutes', t.minutes], ['Seconds', t.seconds]]
  return (
    <section className="band"><div>
      <div className="eyebrow">Counting down to the Muhurtham</div><h2>{c.heading}</h2>
      {t.done
        ? <p className="font-serif" style={{ fontSize: 26, color: 'var(--maroon)' }}>{c.doneMessage}</p>
        : <div className="cd">{units.map(([l, n]) => <div key={l}><b>{String(n).padStart(2, '0')}</b><span>{l}</span></div>)}</div>}
    </div></section>
  )
}
