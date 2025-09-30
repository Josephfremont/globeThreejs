import React, { useRef, useEffect } from 'react'
import { OrbitControls, useScroll } from "@react-three/drei"
import { EarthSecondBasic } from "./EarthSecondBasic"
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const ExperienceEarthSecondBasic = ({ position, cameraPosition }) => {
  const scroll = useScroll()
  const { camera } = useThree()
  const radius = 5 // Distance constante par rapport au globe

  // Caméra MONTE et DESCEND
  // useFrame(() => {
  //   const angle = scroll.offset * Math.PI * 2 // 0 → 2π

  //   // Caméra tourne en vertical (cercle autour de X)
  //   camera.position.x = 0
  //   camera.position.y = radius * Math.sin(angle)
  //   camera.position.z = radius * Math.cos(angle)

  //   camera.lookAt(0, 0, 0)
  // })

  // useEffect(() => {
  //   camera.position.set(...position)
  //   camera.lookAt(0, 0, 0)
  // }, [position])

  const targetRef = useRef(new THREE.Vector3(...position))

  useEffect(() => {
    targetRef.current.set(...position)
  }, [position])

  useFrame(() => {
    camera.position.lerp(targetRef.current, 0.01)
    camera.lookAt(cameraPosition[0], cameraPosition[1], cameraPosition[2])
  })

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <OrbitControls enabled={true} />
      <EarthSecondBasic />
    </>
  )
}
