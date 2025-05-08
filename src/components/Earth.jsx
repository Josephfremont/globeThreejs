import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Earth(props) {
  const { nodes, materials } = useGLTF('./models/earth.glb')
  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.Earth_Surfacemat_0.geometry} material={materials['Surface.mat']} scale={100000000000000} />
    </group>
  )
}

useGLTF.preload('./models/earth.glb')