import { useRef, useState, type RefObject } from 'react'
import { cos, hash, instanceIndex, positionLocal, sin, time, uniform, vec3 } from 'three/tsl'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { easing } from 'maath'
import '../lab.css'

const SPREAD = vec3(4, 3, 3) // size of the cloud: width, height, depth
const cursor = uniform('vec3')

// Each dot sits at the cursor plus its own random offset.
const offset = vec3(hash(instanceIndex), hash(instanceIndex.add(1000)), hash(instanceIndex.add(2000)))

// Each dot loops around its spot at its own speed, from its own starting point.
const random = hash(instanceIndex.add(3000))
const t = time.mul(random.add(0.5)).add(random.mul(100))
const loop = vec3(cos(t), sin(t), sin(t.mul(2))).mul(random.oneMinus().add(0.5)) // loop radius: 0.5 to 1.5, bigger is slower

const positionNode = positionLocal
  .mul(cos(t)) // pulse: shrink to nothing and grow back
  .add(cursor)
  .add(offset.sub(0.5).mul(SPREAD))
  .add(loop)

function Swarm({ count }: { count: number }) {
  const radius = 0.2 / count ** 0.25 // more dots, smaller dots: 0.06 at 100, 0.02 at 10,000
  const opacity = Math.min(1, 35 / count ** 0.35) // more dots, fainter dots: 1 at 10,000, 0.28 at 1,000,000
  const sides = count >= 2000000 ? 3 : count > 10000 ? 6 : 32 // the smaller the dot, the fewer sides it needs

  useFrame(({ pointer, viewport }, delta) => {
    const { width, height } = viewport.getCurrentViewport() // visible area at the current zoom
    const x = (pointer.x * width) / 2
    const y = (pointer.y * height) / 2
    easing.damp3(cursor.value, [x, y, 0], 0.3, delta)
  })

  return (
    // three can't see the GPU positions, so stop it from hiding the mesh as "off screen".
    <mesh count={count} frustumCulled={false}>
      <circleGeometry args={[radius, sides]} />
      <meshBasicNodeMaterial
        color="#6b86a8"
        positionNode={positionNode}
        transparent
        opacity={opacity}
        depthWrite={false} // let dots behind show through
      />
    </mesh>
  )
}

// Counts frames and writes the rate straight to the page twice a second, so React doesn't re-render.
function Fps({ output }: { output: RefObject<HTMLSpanElement | null> }) {
  const timer = useRef({ start: 0, frames: 0 })

  useFrame(() => {
    const { start, frames } = timer.current
    const now = performance.now()
    timer.current.frames = frames + 1
    if (now - start < 500) return
    if (start && output.current) {
      output.current.textContent = ` · ${Math.round(((frames + 1) * 1000) / (now - start))} FPS`
    }
    timer.current = { start: now, frames: 0 }
  })

  return null
}

export default function Lab006() {
  const fps = useRef<HTMLSpanElement>(null)

  // The slider holds a power of 10 (2 = 100, 7 = 10,000,000), so each step multiplies the count.
  const [power, setPower] = useState(4)
  const count = Number((10 ** power).toPrecision(3))
  const label = `${count.toLocaleString()} particles`

  return (
    <>
      <Canvas style={{ background: '#f7f4ec', width: '100vw', height: '100vh', touchAction: 'none' }}>
        <Swarm count={count} />
        <Fps output={fps} />
        {/* Zoom only: the dots are flat, so they would vanish from the side. */}
        <OrbitControls enableRotate={false} enablePan={false} minDistance={2} maxDistance={10} />
      </Canvas>

      <label
        style={{
          position: 'fixed',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(420px, calc(100vw - 32px))',
          display: 'grid',
          gap: 8,
          textAlign: 'center',
          color: '#1a2a44',
          font: '13px/1.4 system-ui, sans-serif',
          fontVariantNumeric: 'tabular-nums',
          accentColor: '#b8893b',
        }}
      >
        <span>
          {label}
          <span ref={fps} aria-hidden="true" />
        </span>
        <input
          type="range"
          min={2}
          max={7}
          step={0.1}
          value={power}
          aria-valuetext={label}
          onChange={(e) => setPower(Number(e.target.value))}
        />
      </label>
    </>
  )
}
