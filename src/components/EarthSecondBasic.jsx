import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export function EarthSecondBasic(props) {
  const group = useRef() // 🟢 Ici tu définis le ref
  const { nodes, materials } = useGLTF('./models/earthSecondBasic8k.glb')
  // const { nodes, materials } = useGLTF('./models/earthSecondBasic.glb')
  // const { nodes, materials } = useGLTF('./models/earthSecondBasic4k.glb')

  // 🌀 Rotation du globe
  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.0005
    }
  })

  return (
    <group ref={group} {...props} dispose={null}> {/* 🟢 On attache le ref ici */}
      <group scale={1.875}>
        <mesh geometry={nodes.pSphere1_phong1_0.geometry} material={materials.phong1} />
        <mesh geometry={nodes.pSphere1_phong1_0_1.geometry} material={materials.phong1} />
      </group>
      <group scale={1.9}>
        <mesh geometry={nodes.pSphere4_lambert6_0.geometry} material={materials.lambert6} />
        <mesh geometry={nodes.pSphere4_lambert6_0_1.geometry} material={materials.lambert6} />
      </group>
      <group scale={1.922}>
        <mesh geometry={nodes.pSphere5_lambert7_0.geometry} material={materials.lambert7} />
        <mesh geometry={nodes.pSphere5_lambert7_0_1.geometry} material={materials.lambert7} />
      </group>
    </group>
  )
}

useGLTF.preload('./models/earthSecondBasic8k.glb')
