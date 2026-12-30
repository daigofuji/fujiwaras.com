import { cos, hash, instanceIndex, positionLocal, sin, time, uniform, vec3 } from 'three/tsl'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { easing } from 'maath'
import '../lab.css'

const COUNT = 100
const cursor = uniform('vec3')

// Each dot sits at the cursor plus its own random offset.
const offset = vec3(hash(instanceIndex), hash(instanceIndex.add(1000)), hash(instanceIndex.add(2000)))

// Each dot loops around its spot at its own speed, from its own starting point.
const random = hash(instanceIndex.add(3000))
const t = time.mul(random.add(0.5)).add(random.mul(100))
const loop = vec3(cos(t), sin(t), sin(t.mul(2))).mul(0.5)

const positionNode = positionLocal
  .mul(cos(t)) // pulse: shrink to nothing and grow back
  .add(cursor)
  .add(offset.sub(0.5).mul(3))
  .add(loop)

function Swarm() {
  useFrame(({ pointer, viewport }, delta) => {
    const { width, height } = viewport.getCurrentViewport() // visible area at the current zoom
    const x = (pointer.x * width) / 2
    const y = (pointer.y * height) / 2
    easing.damp3(cursor.value, [x, y, 0], 0.3, delta)
  })

  return (
    // three can't see the GPU positions, so stop it from hiding the mesh as "off screen".
    <mesh count={COUNT} frustumCulled={false}>
      <circleGeometry args={[0.05, 32]} />
      <meshBasicNodeMaterial color="#6b86a8" positionNode={positionNode} />
    </mesh>
  )
}

export default function Lab006() {
  return (
    <Canvas style={{ background: '#f7f4ec', width: '100vw', height: '100vh', touchAction: 'none' }}>
      <Swarm />
      {/* Zoom only: the dots are flat, so they would vanish from the side. */}
      <OrbitControls enableRotate={false} enablePan={false} minDistance={2} maxDistance={20} />
    </Canvas>
  )
}
