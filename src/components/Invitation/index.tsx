import { wedding } from '../../config/wedding'
import Reveal from '../Reveal'

export function Invitation() {
  const i = wedding.invitation
  return (
    <section className="band"><Reveal>
      <div className="font-tamil" style={{ color: 'var(--gold)', fontSize: 18 }}>{i.blessing}</div>
      <h2>{i.heading}</h2><p>{i.body}</p>
    </Reveal></section>
  )
}
export function Story() {
  const b = wedding.beginning
  return (
    <section><Reveal>
      <div className="eyebrow">{b.eyebrow}</div><div className="orn">❀</div>
      <p className="font-serif" style={{ fontSize: 24, lineHeight: 1.5, color: 'var(--burg)', fontStyle: 'italic' }}>{b.line}</p>
      <p style={{ marginTop: 14, fontSize: 15 }}>{b.sub}</p>
    </Reveal></section>
  )
}
export function Breakfast() {
  const b = wedding.breakfast
  return (
    <section><Reveal>
      <div className="eyebrow">{b.eyebrow}</div><h2>{b.heading}</h2><p>{b.body}</p>
      <p className="ven" style={{ marginTop: 16 }}>{b.venue}</p><p className="loc" style={{ marginBottom: 0 }}>{b.location}</p>
    </Reveal></section>
  )
}
export function Closing() {
  const c = wedding.closing
  return (
    <section className="band"><Reveal>
      <div className="orn">❀ ✦ ❀</div><h2>{c.heading}</h2><p>{c.body}</p>
      <div className="font-tamil" style={{ color: 'var(--maroon)', fontSize: 20, marginTop: 18 }}>{c.tamil}</div>
    </Reveal></section>
  )
}
