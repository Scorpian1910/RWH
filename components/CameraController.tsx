'use client'

import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { useCameraTransition } from '@/hooks/useCameraTransition'
import { useStage } from '@/hooks/useStageManager'
import { STAGES } from '@/lib/stageConfig'

export default function CameraController() {
  const { camera } = useThree()
  const { current } = useStage()
  const prevStage = useRef<number | null>(null)

  const stageData = STAGES.find((s) => s.id === current.id)
  const cam = stageData?.camera

  const { goTo } = useCameraTransition(
    cam?.position || [camera.position.x, camera.position.y, camera.position.z],
    cam?.rotation || [camera.rotation.x, camera.rotation.y, camera.rotation.z],
    cam?.target || [0, 0, 0]
  )

  useEffect(() => {
    if (!cam || prevStage.current === current.id) return
    prevStage.current = current.id
    goTo(cam.position, cam.rotation)
  }, [cam, current.id])

  return null
}
