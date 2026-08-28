import React from 'react'

export default function Hero() {
  return (
    <header className="hero-landing">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="hero-content container">
        <div className="hero-left">
          <div className="hero-visual">
            {/* <img src="/assets/sliding-window-3d.svg" alt="3D sliding window" /> */}
          </div>
        </div>

        <div className="hero-right">
          <h1 className="hero-title">Shriram Aluminium Works</h1>
          <p className="hero-sub">With 30 years of expertise, we manufacture premium aluminium & PVC sliding windows and glass partitions. With in-house powder coating and complete material supply under one roof, we deliver reliable, end-to-end solutions for every project.</p>

          <div className="hero-ctas">
            <a href="#services" className="btn btn-ghost hero-cta outline">Explore Our Work</a>
            <a href="tel:+918308185038" className="btn btn-primary hero-cta">Call Now</a>
          </div>
        </div>
      </div>
    </header>
  )
}
