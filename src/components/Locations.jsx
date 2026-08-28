import React from 'react'

const photos = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    title: 'House Facade Windows',
    detail: 'Large window openings across a modern home facade'
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    title: 'Aluminium Sliding Windows',
    detail: 'Slim aluminium frames for bright living spaces'
  },
  {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
    title: 'Building Window Installation',
    detail: 'Window lines and balconies across a residential building'
  },
  {
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    title: 'Office Glass Partitions',
    detail: 'Glass-framed divisions for an open-plan office'
  },
  {
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',
    title: 'Aluminium Glass Frontage',
    detail: 'Clear framed frontage for a commercial workspace'
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
    title: 'UPVC Sliding Windows',
    detail: 'Clean white sliding window frames for a home'
  },
  {
    image: '/assets/partition.png',
    title: 'Glass Partition Installation',
    detail: 'Clear glass panels with precision aluminium framing'
  },
  {
    image: '/assets/aluminium.png',
    title: 'Building Window Frames',
    detail: 'Precision-fitted aluminium sections'
  }
]

export default function Locations() {
  return (
    <section className="section work container" id="locations">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Portfolio</span>
          <h2>Our Work</h2>
          <p className="work-intro">A look at the aluminium windows and glass partition systems we make and install for homes, offices, and buildings.</p>
        </div>
      </div>

      <div className="work-grid">
        {photos.map((p, i) => (
          <figure className="work-item" key={`${p.title}-${i}`}>
            <img src={p.image} alt={p.title} />
            <figcaption className="work-overlay">
              <strong>{p.title}</strong>
              <span>{p.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
