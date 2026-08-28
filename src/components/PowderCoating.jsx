import React from 'react'

const materials = [
  'Powder Coated Aluminium Material',
  'Glass',
  'Partition Boards',
  'Rubber/Woolpile',
  'Bearings',
  'Locks',
  'U Channels',
  'Silicon Tubes and Gun',
  'Screws',
  'Mosquito Net',
  'Lowers',
  'Aluminium L Angles/Pipes'
]

export default function PowderCoating() {
  return (
    <section className="section powder-section container" id="powder-coating">
      <div className="powder-hero">
        <div className="powder-copy">
          <span className="eyebrow powder-eyebrow">Our in-house facility</span>
          <h2>Powder coating built around quality control.</h2>
          <p>
            Our in-house aluminium powder coating plant gives us control over the finish,
            consistency, and durability of every material we supply. Because the process is
            managed under one roof, we can maintain better colour matching, stronger surface
            protection, and dependable quality from production to installation.
          </p>
          <div className="powder-points">
            <span>Consistent finish</span>
            <span>Better surface protection</span>
            <span>Quality checked in-house</span>
          </div>
        </div>
        <div className="powder-visual">
          <img src="/assets/plant.png" alt="Our aluminium powder coating plant" />
        </div>
      </div>

      <div className="materials-block">
        <div className="materials-heading">
          <span className="eyebrow">Material desk</span>
          <h3>Everything needed for a complete installation.</h3>
          <p>We supply the supporting materials and hardware required for windows, partitions, and finishing work.</p>
        </div>
        <div className="materials-layout">
          <div className="materials-visual">
            <img src="/assets/material-2.png" alt="Complete material supply for aluminium and glass work" />
          </div>
          <ol className="materials-list">
            {materials.map((material, index) => (
              <li key={material}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{material}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
