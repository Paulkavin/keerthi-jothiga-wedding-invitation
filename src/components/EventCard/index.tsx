import { Navigation } from 'lucide-react'
import { wedding, type WeddingEvent } from '../../config/wedding'
import Reveal from '../Reveal'

function EventCard({ e }: { e: WeddingEvent }) {
  const m = e.id === 'marriage'
  return (
    <Reveal>
      <article className={`ev ${m ? 'm' : ''}`}>
        <div className="eyebrow">{e.label}{e.tamilLabel && <> · <span className="font-tamil" style={{ letterSpacing: 0, fontSize: 13 }}>{e.tamilLabel}</span></>}</div>
        <h3>{e.title}</h3>
        <div className="big">{e.day}</div>
        <div className="when">{e.weekday} · {e.monthYear}</div>
        <div className="time">{e.time}</div>
        {e.note && <div className="warn">{e.note}</div>}
        <div className="ven">{e.venue}</div><div className="loc">{e.location}</div>
        <a className={`btn ${m ? 'gold' : 'o'}`} href={e.mapUrl} target="_blank" rel="noopener noreferrer"><Navigation size={16} />Get Directions</a>
      </article>
    </Reveal>
  )
}
export default function Events() {
  return (
    <section className="band" id="events"><div>
      <div className="eyebrow">Wedding Celebrations</div><h2>Join us for two blessed occasions</h2>
      <div className="cards">{wedding.events.map(e => <EventCard key={e.id} e={e} />)}</div>
    </div></section>
  )
}
