import { useState, useEffect } from 'react'
import ScrollProgress from '../components/ScrollProgress'
import SiteFooter     from '../components/SiteFooter'
import MetodoHero      from '../components/chapters/MetodoHero'
import MetodoFase1     from '../components/chapters/MetodoFase1'
import MetodoFase2     from '../components/chapters/MetodoFase2'
import MetodoFase3     from '../components/chapters/MetodoFase3'
import MetodoFase4     from '../components/chapters/MetodoFase4'
import MetodoCta       from '../components/chapters/MetodoCta'

export default function Metodo() {
  return (
    <>
      <ScrollProgress />
      <div className="scroll-container">
        <MetodoHero />
        <MetodoFase1 />
        <MetodoFase2 />
        <MetodoFase3 />
        <MetodoFase4 />
        <MetodoCta />
      </div>
      <SiteFooter />
    </>
  )
}
