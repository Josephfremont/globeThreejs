import { useState } from 'react'
import './App.css'
import { Canvas } from '@react-three/fiber'
import { ExperienceCube } from './components/ExperienceCube'
import { ExperienceEarth } from './components/ExperienceEarth'
import { ExperienceOffice } from './components/ExperienceOffice'
import { ExperienceEarthBasic } from './components/ExperienceEarthBasic'
import { ExperienceEarthSecondBasic } from './components/ExperienceEarthSecondBasic'

function App() {

  return (
    <Canvas>
      <ExperienceEarthSecondBasic /> 
    </Canvas>
  )
}

export default App
