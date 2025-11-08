'use client'

import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import dynamic from 'next/dynamic'
import { Environment, OrbitControls } from '@react-three/drei'
import { StageProvider } from '@/hooks/useStageManager'
import StageOverlay from '@/components/StageOverlay'
import { StageNavigator } from '@/components/StageNavigator'

const MainScene = dynamic(() => import('../components/MainScene'), { ssr: false })

export default function Page() {
  const [coords, setCoords] = useState({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 })

  return (
    <main className="fixed inset-0 h-screen w-screen overflow-hidden bg-[#0d1117]">
      <StageProvider>
        <Canvas
          shadows
          camera={{
            position: [6.46, 2.4, 6.75],
            rotation: [-0.41, 0.84, 0.32],
            fov: 45,
          }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={1.6} castShadow />
          <fog attach="fog" args={['#0d1117', 10, 40]} />

          {/* Disable OrbitControls when using auto camera */}
          <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />

          <Suspense fallback={null}>
            <MainScene setCoords={setCoords} />
            <Environment preset="city" background blur={0.5} />
          </Suspense>
        </Canvas>

        <StageOverlay />
        <StageNavigator />

        {/* Debug Overlay */}
        <div className="absolute bottom-4 right-4 text-white bg-black/60 p-3 rounded-lg text-sm font-mono z-20">
          <div>📸 <strong>Camera</strong></div>
          <div>X: {coords.x}</div>
          <div>Y: {coords.y}</div>
          <div>Z: {coords.z}</div>
          <div>RX: {coords.rx}</div>
          <div>RY: {coords.ry}</div>
          <div>RZ: {coords.rz}</div>
        </div>
      </StageProvider>
    </main>
  )
}
