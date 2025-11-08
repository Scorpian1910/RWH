# Next.js 14 + Three.js Interactive 3D Scene

A modern web application featuring an interactive 3D scene built with Next.js 14, Three.js, React Three Fiber, and Tailwind CSS.

## Features

- Interactive 3D objects (rotating cube and sphere)
- OrbitControls for camera manipulation
- Responsive design with Tailwind CSS
- Beautiful gradient background
- Ambient and directional lighting
- Environment lighting for realistic reflections
- TypeScript for type safety
- App Router architecture (Next.js 14)

## Technologies Used

- **Next.js 13.5.1**: React framework with App Router
- **React 18.2.0**: UI library
- **Three.js 0.159.0**: 3D graphics library
- **@react-three/fiber 8.15.0**: React renderer for Three.js
- **@react-three/drei 9.88.0**: Useful helpers for React Three Fiber
- **Tailwind CSS 3.3.3**: Utility-first CSS framework
- **TypeScript 5.2.2**: Static type checking

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Building for Production

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Project Structure

```
project/
├── app/
│   ├── page.tsx          # Main home page with 3D scene
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles and Tailwind
├── components/
│   ├── Scene.tsx         # React Three Fiber 3D scene
│   └── ui/               # shadcn/ui components
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## How It Works

### Scene Component (`components/Scene.tsx`)

The Scene component contains the 3D environment:

- **Canvas**: The main container for the 3D scene from @react-three/fiber
- **Lighting**:
  - `ambientLight`: Provides soft overall illumination (intensity: 0.5)
  - `directionalLight`: Main light source from top-right (intensity: 1)
  - Secondary `directionalLight`: Fill light from bottom-left (intensity: 0.3)
- **3D Objects**:
  - `RotatingBox`: Blue cube that rotates on X and Y axes
  - `RotatingSphere`: Green sphere with different rotation speeds
- **Environment**: Sunset preset for realistic reflections and ambient lighting
- **OrbitControls**: Enables camera interaction
  - Left-click + drag: Rotate
  - Scroll: Zoom in/out
  - Right-click + drag: Pan
  - Min distance: 5 units
  - Max distance: 20 units

### Home Page (`app/page.tsx`)

- Uses `dynamic` import to load the Scene component client-side only (no SSR)
- Responsive layout with centered content
- Gradient background (slate colors)
- Title and instructions overlay
- Technology badge at the bottom

### Animations

The `useFrame` hook from @react-three/fiber runs on every frame:
- Box rotates at 0.5 rad/s on X-axis and 0.3 rad/s on Y-axis
- Sphere rotates at 0.2 rad/s on X-axis and 0.4 rad/s on Y-axis

## Customization

### Change 3D Object Colors

Edit the `meshStandardMaterial` color prop in `components/Scene.tsx`:

```tsx
<meshStandardMaterial
  color="#3b82f6"  // Change this hex color
  metalness={0.5}   // 0-1, higher = more metallic
  roughness={0.2}   // 0-1, higher = more rough
/>
```

### Adjust Rotation Speed

Modify the delta multiplier in the `useFrame` callback:

```tsx
meshRef.current.rotation.x += delta * 0.5  // Increase for faster rotation
```

### Change Environment

Replace the preset in the `Environment` component:

```tsx
<Environment preset="sunset" />  // Try: "dawn", "night", "warehouse", "forest", etc.
```

### Modify Camera Position

Update the camera prop in the Canvas:

```tsx
<Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers with WebGL support

## Performance Notes

- The scene uses SSR: false to avoid server-side rendering issues with Three.js
- OrbitControls are optimized for smooth interactions
- Environment maps are pre-loaded for better performance

## License

MIT

## Lyout

project/
├── app/                                # Next.js App Router entry
│   ├── layout.tsx                      # Root layout (HTML, metadata, providers)
│   ├── page.tsx                        # Main 3D landing page
│   ├── globals.css                     # Global styles (Tailwind base, etc.)
│   ├── (routes)/                       # Grouped routes (optional)
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── gallery/page.tsx
│   └── api/                            # (Optional) Next.js server routes
│       ├── models/
│       │   └── route.ts                # Example API for serving model metadata
│       └── hello/route.ts
│
├── components/                         # Reusable React components
│   ├── Scene.tsx                       # Main 3D scene (React Three Fiber)
│   ├── CanvasWrapper.tsx               # Sets up <Canvas> and camera controls
│   ├── LayoutHeader.tsx                # Navbar/Header UI
│   ├── LayoutFooter.tsx                # Footer
│   ├── loaders/                        # Loading UI components
│   │   └── ModelLoader.tsx
│   └── ui/                             # shadcn/ui system
│       ├── button.tsx
│       ├── card.tsx
│       └── ...
│
├── lib/                                # Helper utilities & configs
│   ├── utils.ts                        # Reusable functions
│   ├── constants.ts                    # App-wide constants
│   ├── hooks/
│   │   ├── useModel.ts                 # Custom hook for loading models
│   │   └── useWindowSize.ts
│   └── store/                          # Zustand or context state management
│       └── sceneStore.ts
│
├── public/                             # Static assets
│   ├── models/                         # 3D assets (GLTF/GLB/FBX)
│   │   ├── rain_tank.glb
│   │   ├── filter_unit.glb
│   │   └── ground_section.glb
│   ├── textures/                       # Texture maps
│   │   ├── metal_roughness.jpg
│   │   ├── soil_diffuse.png
│   │   └── water_normal.jpg
│   ├── hdr/                            # Environment HDRI files
│   │   └── studio_light.hdr
│   ├── icons/
│   ├── favicon.ico
│   └── logo.png
│
├── styles/                             # Tailwind extensions & SCSS (optional)
│   └── animations.css
│
├── types/                              # Global TypeScript interfaces
│   ├── scene.ts
│   └── model.ts
│
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── postcss.config.js

