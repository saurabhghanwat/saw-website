import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-title">Shriram Aluminium Works</p>
        <p className="footer-description">
          Manufacturer and supplier of aluminium and UPVC sliding windows, glass partitions,
          mosquito screens, aluminium sections, and hardware.
        </p>
        <p className="footer-copyright">© {new Date().getFullYear()} Shriram Aluminium Works — Built by Saurabh Ghanwat</p>
      </div>
    </footer>
  )
}
