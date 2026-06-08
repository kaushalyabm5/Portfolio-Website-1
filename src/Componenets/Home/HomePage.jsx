import React from 'react'
import HomeHero from './HomeHero'
import AboutMe from './AboutMe'
import Projects from './Projects'
import Services from './Services'
import Process from './Process'
import CTA from './CTA'
import Footer from '../Footer'

const HomePage = () => {
  return (
    <div>
        <HomeHero />
        <AboutMe />
        <Projects />
        <Services />
        <Process />
        <CTA />
        <Footer />
    </div>
  )
}

export default HomePage