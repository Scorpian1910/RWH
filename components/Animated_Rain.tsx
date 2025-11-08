"use client";

import React, { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Model as RainDropModel } from "./Rain_drops";

export default function AnimatedRain({ count = 50 }: { count?: number }) {
  const group = useRef<THREE.Group>(null!);

  // Randomized initial positions for each drop
  const drops = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 20, // spread horizontally
        y: Math.random() * 10 + 5, // initial height
        z: (Math.random() - 0.5) * 20,
        speed: 2 + Math.random() * 2, // random fall speed
      })),
    [count]
  );

  useFrame((_, delta) => {
    group.current.children.forEach((drop, i) => {
      drop.position.y -= drops[i].speed * delta;
      if (drop.position.y < -1) {
        drop.position.y = 10; // reset to top
        drop.position.x = (Math.random() - 0.5) * 20;
        drop.position.z = (Math.random() - 0.5) * 20;
      }
    });
  });

  return (
    <group ref={group}>
      {drops.map((d, i) => (
        <RainDropModel key={i} position={[d.x, d.y, d.z]} scale={0.05} />
      ))}
    </group>
  );
}
