import React from 'react'

export default function About() {
  return (
    <section className="section about container" id="about">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Our story</span>
          <h2>About Us</h2>
        </div>
      </div>

      <div className="about-shell">
        <div className="about-grid">
          <div className="about-copy">
            <p>
              Shriram Aluminium Works has over 30 years of experience manufacturing aluminium sliding windows,
              glass partitions, and glass section windows. We operate our own powder coating plant to ensure
              consistent, high-quality finishes.
            </p>
            <p>
              We supply all aluminium hardware: rubbers, bearings, locks, screws and other consumables required
              for installation and maintenance.
            </p>
          </div>

          <div className="about-highlights">
            <div className="metric-card">
              <strong>30+</strong>
              <span>Years of craftsmanship</span>
            </div>
            <div className="metric-card">
              <strong>100%</strong>
              <span>In-house finishing</span>
            </div>
            <div className="metric-card">
              <strong>24/7</strong>
              <span>Support mindset</span>
            </div>
            <div className="metric-card">
              <strong>Custom</strong>
              <span>Project-focused solutions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
