import React, { forwardRef,useEffect, useLayoutEffect, useRef, useImperativeHandle } from 'react'
import { useGLTF, useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import gsap from "gsap";

export const FLOOR_HEIGHT = 2.3
export const NB_FLOORS = 3;

export const EarthSecondBasic = forwardRef((props, externalRef) => {
  const group = useRef()

  // const ref = useRef()
  const tl = useRef()

  const { nodes, materials } = useGLTF('./models/earthSecondBasic8k.glb')
  // const { nodes, materials } = useGLTF('./models/earthSecondBasic.glb')
  // const { nodes, materials } = useGLTF('./models/earthSecondBasic4k.glb')


  // Permet à ExperienceEarthSecondBasic d'accéder à group
  // useImperativeHandle(externalRef, () => ({
  //   group,
  // }))

  // const scroll = useScroll();


  // useFrame(() => {
  //   //rotation du globe
  //   if (group.current) {
  //     group.current.rotation.y += 0.0005
  //   }

  //   //scrolling effect
  //   tl.current.seek(scroll.offset * tl.current.duration());

  //   console.log("Scroll offset:", scroll.offset)
  // })

  

  
  // useLayoutEffect(() => {
  //   tl.current = gsap.timeline();

  //   // VERTICAL ANIMATION
  //   tl.current.to(
  //     group.current.position,
  //     {
  //       duration: 0.5,
  //       y: -FLOOR_HEIGHT * (NB_FLOORS - 1),
  //     },
  //     0
  //   ) 
  // },[])

  return (
    <group ref={group} {...props} dispose={null} position={[0, 0, 0]}> {/* 🟢 On attache le ref ici */}
      <group scale={1.875}>
        <mesh geometry={nodes.pSphere1_phong1_0.geometry} material={materials.phong1} />
        <mesh geometry={nodes.pSphere1_phong1_0_1.geometry} material={materials.phong1} />
      </group>
      <group scale={1.9} position={[0, 0, 0]}>
        <mesh geometry={nodes.pSphere4_lambert6_0.geometry} material={materials.lambert6} />
        <mesh geometry={nodes.pSphere4_lambert6_0_1.geometry} material={materials.lambert6} />
      </group>
      <group scale={1.922} position={[0, 0, 0]}>
        <mesh geometry={nodes.pSphere5_lambert7_0.geometry} material={materials.lambert7} />
        <mesh geometry={nodes.pSphere5_lambert7_0_1.geometry} material={materials.lambert7} />
      </group>
    </group>
  )
})

useGLTF.preload('./models/earthSecondBasic8k.glb')
