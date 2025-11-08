'use client'

import { useThree, useFrame, invalidate } from '@react-three/fiber'
import { useSpring } from '@react-spring/three'
import { useEffect } from 'react'

/**
 * Smoothly interpolate camera position & rotation.
 * Uses useFrame() to continuously update camera transforms.
 */
export function useCameraTransition(
  targetPos: [number, number, number],
  targetRot: [number, number, number],
  targetLook: [number, number, number]
) {
  const { camera } = useThree()

  const [springs, api] = useSpring(() => ({
    pos: targetPos,
    rot: targetRot,
    config: {
      duration: 1000,
      easing: (t: number) => t * t * (3 - 2 * t), // easeInOutCubic
    },
  }))

  // apply camera position and rotation on each frame
  useFrame(() => {
    const pos = springs.pos.get()
    const rot = springs.rot.get()
    camera.position.set(pos[0], pos[1], pos[2])
    camera.rotation.set(rot[0], rot[1], rot[2])
    invalidate() // ensure the frame renders during animation
  })

  // function to trigger a new camera transition
  const goTo = (pos: [number, number, number], rot: [number, number, number]) => {
    api.start({ pos, rot })
  }

  return { goTo, api, springs }
}
