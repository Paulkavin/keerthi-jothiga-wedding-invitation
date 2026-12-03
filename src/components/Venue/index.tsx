import { Navigation } from 'lucide-react'
import { wedding } from '../../config/wedding'
export default function Venues() {
  const [rec, mar] = wedding.events, b = wedding.breakfast
  const items = [
    { k: 'Reception', v: rec.venue, l: rec.location, u: rec.mapUrl },
    { k: 'Marriage', v: mar.venue, l: mar.location, u: mar.mapUrl },
    { k: 'Welcome & Breakfast', v: b.venue, l: b.location, u: b.mapUrl },
  ]
  return (
    <section className="wide">
      <div className="eyebrow">Venue &amp; Directions</div><h2>Find your way</h2>
      <div className="vl">{items.map(i => (
        <div className="vc" key={i.k}><small>{i.k}</small><strong>{i.v}</strong><span>{i.l}</span>
          <a className="btn o" href={i.u} target="_blank" rel="noopener noreferrer"><Navigation size={16} />Get Directions</a></div>
      ))}</div>
    </section>
  )
}
