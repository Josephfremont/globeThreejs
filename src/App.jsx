import { useEffect, useState } from 'react'
import './App.css'
import { Canvas, useThree } from '@react-three/fiber'
import { ExperienceEarthSecondBasic } from './components/ExperienceEarthSecondBasic'
import { ExperienceCube } from './components/ExperienceCube'
import { ExperienceOffice } from './components/ExperienceOffice'
import { ScrollControls } from '@react-three/drei'

const NB_FLOORS = 3

function App() {

  // const { camera } = useThree()
  // Left to Right [0]
  // Up to Down [1]
  // Left to Right [2]
  const cameraPositionList = {
    "Default": [0, 0, 0],
    "SideRight": [0, 0, -4],
    "SideLeft": [-2, 0, 0]
  }

  const positionList = {
    "Default": [0, 0, 5],
    "France": [-5, 4, 2],
    "Etats unis": [14, 0, 0],
    "Chine": [2, 3, 5],
    "Afrique du sud": [-5, -3, 5]
  }

  const [experience, setExperience] = useState("earth") // Choix de l'expérience
  const [country, setCountry] = useState([0, 0, 5])

  const [cameraPosition, setCameraPosition] = useState([0, 0, 0])

  // useEffect(() => {
  //   camera.position.set(...country)
  // }, [country])

  return (
    <div className="app">
      {/* BOUTONS HTML */}
      <div className="controls">
        <button onClick={() => setExperience("earth")}>🌍 Terre</button>
        <button onClick={() => setExperience("cube")}>🧊 Cube</button>
        <button onClick={() => setExperience("office")}>🏢 Bureau</button>
      </div>

      <div className="controlsCamera">
        <button onClick={() => setCameraPosition(cameraPositionList["Default"])}>Default</button>
        <button onClick={() => setCameraPosition(cameraPositionList["SideRight"])}>Side right</button>
        <button onClick={() => setCameraPosition(cameraPositionList["SideLeft"])}>Side left</button>
      </div>

      {experience === "earth" && (
        <div className="controlsSecond">
          <button onClick={() => setCountry(positionList['Default'])}>Default</button>
          <button onClick={() => setCountry(positionList['France'])}>France</button>
          <button onClick={() => setCountry(positionList['Etats unis'])}>Etats unis</button>
          <button onClick={() => setCountry(positionList['Chine'])}>Chine</button>
          <button onClick={() => setCountry(positionList['Afrique du sud'])}>Afrique du sud</button>
        </div>
      )}

      

      {/* CANVAS THREE.JS */}
      <Canvas camera={{ position: country, fov: 75 }}>{/* [ tourner autour à gauche ( en négatif: à droite ), tourner autour en haut ( en négatif: en bas ), zoomer ( en négatif pour dézoomer ) ] */}
        <ScrollControls pages={NB_FLOORS} damping={4}>
          {experience === "earth" && <ExperienceEarthSecondBasic position={country} cameraPosition={cameraPosition} />}
          {experience === "cube" && <ExperienceCube />}
          {experience === "office" && <ExperienceOffice />}
        </ScrollControls>
      </Canvas>
    </div>
  )
}

export default App
