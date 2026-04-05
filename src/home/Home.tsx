import React from 'react'
import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Projects } from '../components/sections/Projects'
import { Experience } from '../components/sections/Experience'
import { Contact } from '../components/sections/Contact'
import { Explore } from '../components/Explore'
import { Services } from '../components/sections/Services'


export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </div>
  )
}
