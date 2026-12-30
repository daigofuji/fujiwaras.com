import * as THREE from 'three'
import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber/webgpu'
import { GizmoHelper, GizmoViewport, OrbitControls, useGLTF } from '@react-three/drei'
import '../lab.css'

interface MaterialState {
  roughness: number
  metalness: number
  wireframe: boolean
}

// Presets are just known-good roughness/metalness combos. Wireframe skips
// shading entirely so you can see the underlying mesh geometry.
const PRESETS: Record<string, MaterialState> = {
  Wireframe: { roughness: 0.9, metalness: 0.1, wireframe: true },
  Matte: { roughness: 0.9, metalness: 0.1, wireframe: false },
  Metal: { roughness: 0.25, metalness: 1, wireframe: false },
  Glossy: { roughness: 0.05, metalness: 0, wireframe: false },
}

interface HitterProps extends MaterialState {
  castShadow: boolean
}

function Hitter({ roughness, metalness, wireframe, castShadow }: HitterProps) {
  const { scene } = useGLTF('/hitter.glb')

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = castShadow
        child.receiveShadow = true
      }
    })
  }, [scene, castShadow])

  // Mutate the model's existing materials in place (rather than replacing
  // them) so any baked-in colors/textures survive the roughness/metalness edits.
  useEffect(() => {
    scene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      const materials = Array.isArray(child.material) ? child.material : [child.material]
      materials.forEach((mat) => {
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.roughness = roughness
          mat.metalness = metalness
          mat.wireframe = wireframe
          mat.needsUpdate = true
        }
      })
    })
  }, [scene, roughness, metalness, wireframe])

  return <primitive object={scene} scale={0.15} />
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
    </mesh>
  )
}

useGLTF.preload('/hitter.glb')

export default function Lab003() {
  const [material, setMaterial] = useState<MaterialState>(PRESETS.Matte)
  const [castShadow, setCastShadow] = useState(true)
  const [lights, setLights] = useState({ ambient: 0.8, spotYellow: 90, spotBlue: 80, spotRed: 80 })

  const presetEntries = Object.entries(PRESETS).filter(([name]) => name !== 'Matte')

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <Canvas
        style={{ background: '#0a0a0a', width: '100%', height: '100%' }}
        camera={{ position: [0, 2.2, 6], fov: 45 }}
        renderer={{ shadows: true }}
      >
        <ambientLight intensity={lights.ambient} />
        <spotLight
          position={[5, 8, 3]}
          angle={0.3}
          penumbra={0.8}
          intensity={lights.spotYellow}
          color="#ffaa33"
          castShadow
        />
        <spotLight
          position={[-5, 6, 2]}
          angle={0.4}
          penumbra={1}
          intensity={lights.spotBlue}
          color="#3377ff"
          castShadow
        />
        <spotLight
          position={[0, 4, -5]}
          angle={0.25}
          penumbra={0.6}
          intensity={lights.spotRed}
          color="#ff2200"
          castShadow
        />
        <Hitter {...material} castShadow={castShadow} />
        <Floor />
        <OrbitControls makeDefault target={[0, 0.8, 0]} maxPolarAngle={Math.PI / 2} />
        <GizmoHelper alignment="top-left" margin={[80, 80]}>
          <GizmoViewport axisColors={['#a26363', '#8db399', '#8c9dbf']} labelColor="black" />
        </GizmoHelper>
      </Canvas>

      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          padding: '12px 14px',
          background: 'rgba(10, 10, 10, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 6,
          color: '#eee',
          font: '12px/1.4 system-ui, sans-serif',
          accentColor: '#c9a869',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {presetEntries.map(([name, preset]) => {
            const isActive =
              material.roughness === preset.roughness &&
              material.metalness === preset.metalness &&
              material.wireframe === preset.wireframe

            return (
              <button
                key={name}
                onClick={() => setMaterial(preset)}
                style={{
                  padding: '2px 6px',
                  background: isActive ? '#eee' : 'transparent',
                  border: `1px solid ${isActive ? '#eee' : 'rgba(255, 255, 255, 0.3)'}`,
                  borderRadius: 4,
                  color: isActive ? '#111' : '#eee',
                  fontWeight: isActive ? 600 : 400,
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {name}
              </button>
            )
          })}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <input
            type="checkbox"
            checked={castShadow}
            onChange={(e) => setCastShadow(e.target.checked)}
          />
          cast shadow
        </label>

        <label style={{ opacity: material.wireframe ? 0.4 : 1 }}>
          roughness {material.roughness.toFixed(2)}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={material.roughness}
            disabled={material.wireframe}
            onChange={(e) => setMaterial((m) => ({ ...m, roughness: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>

        <label style={{ opacity: material.wireframe ? 0.4 : 1 }}>
          metalness {material.metalness.toFixed(2)}
          <input
            type="range"
            min={0}
            max={1}
            step={0.5}
            value={material.metalness}
            disabled={material.wireframe}
            onChange={(e) => setMaterial((m) => ({ ...m, metalness: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>

        <label>
          Ambient light {lights.ambient.toFixed(2)}
          <input
            type="range"
            min={0}
            max={3}
            step={0.05}
            value={lights.ambient}
            onChange={(e) => setLights((l) => ({ ...l, ambient: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>

        <label>
          Spot, yellow {lights.spotYellow.toFixed(0)}
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={lights.spotYellow}
            onChange={(e) => setLights((l) => ({ ...l, spotYellow: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>

        <label>
          Spot, blue {lights.spotBlue.toFixed(0)}
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={lights.spotBlue}
            onChange={(e) => setLights((l) => ({ ...l, spotBlue: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>

        <label>
          Spot, red {lights.spotRed.toFixed(0)}
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={lights.spotRed}
            onChange={(e) => setLights((l) => ({ ...l, spotRed: Number(e.target.value) }))}
            style={{ display: 'block', width: '100%', height: 12 }}
          />
        </label>
      </div>
    </div>
  )
}
