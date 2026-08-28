import React from 'react'

const clients = [
  {
    name: 'Phaltan Education Society',
    type: 'Education'
  },
  {
    name: 'Shriram Education Society',
    type: 'Institutional'
  },
  {
    name: 'Govind Milk',
    type: 'Dairy'
  },
  {
    name: 'Swaraj Milk',
    type: 'Dairy'
  },
  {
    name: 'Ram Constructions',
    type: 'Construction'
  }
]

const sectors = ['Education', 'Commercial', 'Residential', 'Industrial', 'Institutional']

export default function Clients() {
  return (
    <section className="section clients container" id="clients">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Trusted by</span>
          <h2>Our Clients</h2>
        </div>
      </div>

      <div className="clients-shell">
        <div className="clients-featured">
          <div className="featured-badge">Trusted clients</div>
          <h3>Built for institutions, businesses, and growing spaces.</h3>
          <p>We partner with institutions, contractors, and businesses that value quality workmanship and reliable service.</p>
          <div className="clients-portfolio">
            {sectors.map((sector) => (
              <span key={sector}>{sector}</span>
            ))}
          </div>
        </div>

        <div className="clients-grid">
          {clients.map((c, index) => (
            <div className="client-card" key={c.name}>
              <span className="client-index">0{index + 1}</span>
              <div className="client-name-wrap">
                <span className="client-tag">{c.type}</span>
                <div className="client-name">{c.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
