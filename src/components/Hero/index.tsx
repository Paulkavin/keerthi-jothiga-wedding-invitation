import { wedding } from '../../config/wedding'
export default function Hero() {
  return (
    <section className="hero">
      <div className="font-tamil" style={{ color: 'var(--gold)', fontSize: 15 }}>{wedding.tamilTitle}</div>
      <div className="eyebrow" style={{ marginTop: 6 }}>{wedding.tagline}</div>
      <div className="arch">
        <img src={wedding.image} alt={wedding.imageAlt} width={1024} height={1536} fetchPriority="high" />
      </div>
      <h1 className="names">{wedding.groom}<i>&amp;</i>{wedding.bride}</h1>
      <div className="date">{wedding.dateLine}</div>
      <p className="quote">{wedding.heroQuote}</p>
      <div className="orn">✦</div>
      <a className="btn" href="#events">View Celebrations</a>
    </section>
  )
}
