import * as THREE from 'three';
import React from 'react';
import { useGLTF } from '@react-three/drei';
import { GLTF } from 'three-stdlib';

type GLTFAction = any;

type GLTFResult = GLTF & {
  nodes: { Drops_Drops_0: THREE.Mesh };
  materials: { Drops: THREE.MeshPhysicalMaterial };
  animations: GLTFAction[];
};

export function Model(props: JSX.IntrinsicElements['group']) {
  const { nodes, materials } = useGLTF('/rain_drops-transformed.glb') as GLTFResult;

  // Make sure material is visible
  materials.Drops.transparent = true;
  materials.Drops.opacity = 0.8;
  materials.Drops.metalness = 0.1;
  materials.Drops.roughness = 0.2;
  materials.Drops.color = new THREE.Color("#aee1ff");

  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.Drops_Drops_0.geometry}
        material={materials.Drops}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={0.4} // Increase size so visible
      />
    </group>
  );
}

useGLTF.preload('/rain_drops-transformed.glb');
