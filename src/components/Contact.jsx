import React from 'react'

const people = [
  {
    name: 'Mr. Bapu Ghanwat',
    role: 'Co-Founder',
    description: 'Handles aluminium and UPVC window manufacturing requirements.',
    phones: ['8308185038', '9422606338']
  },
  {
    name: 'Mr. Vaibhav Ghanwat',
    role: 'Co-Founder',
    description: 'Handles aluminium, glass, hardware, and complete material supply.',
    phones: ['8390413104', '9730580085']
  }
]

export default function Contact() {
  return (
    <section className="section contact container" id="contact">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Let’s talk</span>
          <h2>Contact</h2>
        </div>
      </div>

      <div className="contact-shell">
        <div className="contact-intro">
          <span className="contact-pill">Project enquiries</span>
          <h3>Let’s discuss your next window or partition project.</h3>
          <p>
            Share your requirements for sliding windows, glass partitions, mosquito screens,
            or aluminium and hardware supply. Our team is ready to help with pricing,
            measurements, and installation details.
          </p>

          <div className="contact-actions">
            <a href="tel:+918308185038" className="btn btn-secondary">Call Now</a>
          </div>

          <div className="contact-meta">
            <div>
              <strong>Custom</strong>
              <span>Design & installation</span>
            </div>
          </div>
        </div>

        <div className="contact-grid">
          {people.map((p) => (
            <article className="contact-card" key={p.name}>
              <div className="contact-info">
                <h3>{p.name}</h3>
                <div className="role">{p.role}</div>
                <p className="contact-description">{p.description}</p>
                <div className="contact-phone-list">
                  {p.phones.map((phone) => (
                    <a href={`tel:+91${phone}`} key={phone}>{phone}</a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
