import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Clients from './components/Clients'
import Locations from './components/Locations'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-root">
      <Nav />
      <Hero />
      <main>
        <About />
        <Services />
        <Clients />
        <Locations />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
