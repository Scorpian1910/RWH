// lib/stageConfig.ts
export type CameraConfig = {
  position: [number, number, number]
    rotation: [number, number, number]
    target: [number, number, number]
};

export type Stage = {
  id: number;
  range: [number, number];
  title: string;
  text: string;
  model: string | null;
  camera?: CameraConfig | null;
};

export const STAGES: Stage[] = [
  {
    id: 0,
    range: [0.0, 0.1],
    title: 'Rainwater Harvesting Site',
    text: 'Scroll down to explore the RWH process.',
    model: 'RWH_site02.glb',
    camera: {
      position: [6.46, 2.4, 6.75],
      rotation: [-0.41, 0.84, 0.32],
      target: [0, 0, 0],
    },
  },
  {
    id: 1,
    range: [0.1, 0.25],
    title: 'Excavation Pit',
    text: 'Excavation completed, plaster work done.',
    model: 'RWH_site02.glb',
    camera: {
      position: [16.98, 0.09, -1.02],
      rotation: [-1.24, 1.44, 1.24],
      target: [0, 0, 0],
    },
  },
  {
    id: 2,
    range: [0.4, 0.6],
    title: 'Gravel Layer',
    text: 'Gravel layer — first filter medium.',
    model: 'gravels.glb',
    camera: {
      position: [16.74, -2.07, -1.8],
      rotation: [2.27, 1.37, -2.28],
      target: [0, 0, 0],
    },
  },
  {
    id: 3,
    range: [0.25, 0.4],
    title: 'Coarse Sand Filling',
    text: 'Coarse sand laid for foundation leveling.',
    model: 'coarse_sand.glb',
    camera: {
      position: [17.07, -0.68, -2.07],
      rotation: [-2.59, 1.21, 2.62],
      target: [0, 0, 0],
    },
  },
  {
    id: 4,
    range: [0.6, 0.8],
    title: 'Water Inflow',
    text: 'Water entering through the inlet pipe.',
    model: 'water_wave.glb',
    camera: {
      position: [16.46, -1.11, -1.8],
      rotation: [-1.57, 1.44, 1.57],
      target: [0, 0, 0],
    },
  },
  {
    id: 5,
    range: [0.8, 1.0],
    title: 'Free Explore Mode',
    text: 'Explore the Rainwater Harvesting site.',
    model: null,
    camera: {
      position: [18.7, 0.61, -1.79],
      rotation: [-2.81, 1.47, 2.81],
      target: [0, 0, 0],
    },
  },
]
