'use client'

import React, { Suspense } from 'react'
import { ScrollControls, Scroll, OrbitControls } from '@react-three/drei'
import AnimatedRain from './Animated_Rain'
import { ScrollScene } from './Scroll_Scene'
import { useFrame, useThree } from '@react-three/fiber'
import dynamic from 'next/dynamic'
// import { StageOrbitControls } from '@/hooks/useCameraManager'

export default function MainScene({
  setCoords,
}: {
  setCoords: (coords: any) => void
}) {
  const { camera } = useThree()

  useFrame(() => {
    setCoords({
      x: Number(camera.position.x.toFixed(2)),
      y: Number(camera.position.y.toFixed(2)),
      z: Number(camera.position.z.toFixed(2)),
      rx: Number(camera.rotation.x.toFixed(2)),
      ry: Number(camera.rotation.y.toFixed(2)),
      rz: Number(camera.rotation.z.toFixed(2)),
    })
  })

  return (
    <>
      <Suspense fallback={null}>
       <ScrollScene />
        <AnimatedRain count={100} />
      </Suspense>
    </>
  )
}
