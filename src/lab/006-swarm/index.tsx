import { Canvas } from '@react-three/fiber'
import '../lab.css'

export default function Lab006() {
  return (
    <Canvas style={{ background: '#f7f4ec', width: '100vw', height: '100vh' }}>
      <mesh>
        <circleGeometry args={[0.05, 32]} />
        <meshBasicMaterial color="#6b86a8" />
      </mesh>
    </Canvas>
  )
}
