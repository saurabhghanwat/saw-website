import React from 'react'

const items = [
  {
    title: 'Aluminum Sliding Windows',
    badge: 'Premium',
    img: '/assets/aluminium.png',
    desc: 'Durable aluminium sliding systems designed for modern homes, offices, and retail spaces.'
  },
  {
    title: 'UPVC Sliding Windows',
    badge: 'Efficient',
    img: '/assets/upvc.png',
    desc: 'Thermal-efficient UPVC sliding windows that balance style, affordability, and practicality.'
  },
  {
    title: 'Aluminum Glass Partitions',
    badge: 'Modern',
    img: '/assets/partition.png',
    desc: 'Contemporary partition systems for offices, institutions, and premium interiors.'
  },
  {
    title: 'Aluminium & Hardware Supply',
    badge: 'Materials',
    img: '/assets/hardware.png',
    desc: 'Supply of aluminium profiles, accessories, rubbers, fittings, locks, and essential hardware.'
  },
  {
    title: 'Aluminium Powder Coating',
    badge: 'Finishing',
    img: '/assets/coated.jpg',
    desc: 'Durable powder coating finishes that protect aluminium frames and give every project a clean, lasting look.'
  }
]

export default function Services() {
  return (
    <section className="section services container" id="services">
      <div className="section-heading">
        <div>
          <span className="eyebrow">What we do</span>
          <h2>Our Services</h2>
        </div>
      </div>

      <div className="services-grid">
        {items.map((it) => (
          <article className="service" key={it.title} aria-labelledby={it.title}>
            <div className="service-media">
              <img src={it.img} alt={it.title} />
            </div>
            <div className="service-meta">
              <span className="service-badge">{it.badge}</span>
            </div>
            <h3>{it.title}</h3>
            <p>{it.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
