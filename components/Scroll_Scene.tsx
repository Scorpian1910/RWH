'use client'

import React, { useRef, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import dynamic from 'next/dynamic'
import * as THREE from 'three'
import CameraController from './CameraController'

const LargeConModel = dynamic(
  () => import('./RWH_with_Filters').then((mod) => mod.Model),
  { ssr: false }
)

export function ScrollScene() {
  const group = useRef<THREE.Group>(null)
  const initialRotation = new THREE.Euler(0, 0, 0)

  useFrame(({ clock }) => {
    if (group.current) {
      const t = clock.getElapsedTime()
      group.current.rotation.y = initialRotation.y + Math.sin(t * 0.08) * 0.02
    }
  })

  return (
    <group ref={group}>
      <CameraController />
      <Suspense fallback={null}>
        <LargeConModel scale={0.5} position={[0, -1, 0]} />
      </Suspense>
    </group>
  )
}
