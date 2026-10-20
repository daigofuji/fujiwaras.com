import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber/webgpu'
import { OrbitControls } from '@react-three/drei'
import '../lab.css'

const CUBE_SIZE = 0.9
const HALF_CUBE = CUBE_SIZE / 2
const FIELD_BASE_Y = -2
const FIELD_BASE_ROTATION = Math.PI / 4

type Point3 = [number, number, number]

// . = empty, 1 = ground level, 2 = raised — lays out where each box sits.
const BOX_LAYOUT = [
  '1.1.11.1.11.1.1',
  '.111.11111..11.',
  '11.111.211.2.11',
  '1.11111.11.11.1',
  '.111.111.11111.',
  '111.2.111.2.111',
  '1.11111.11111.1',
  '.111.2.111.111.',
  '11.111.1.111.11',
  '.11111.111111..',
  '1.1.11.2.11.1.1',
] as const

const BOX_COLORS = [new THREE.Color('#17396c'), new THREE.Color('#24268f')] as const
const BOX_COLOR_PATTERN = [0, 0, 1, 0, 1, 1, 0] as const

const CUBE_EDGES: ReadonlyArray<readonly [Point3, Point3]> = [
  [[-HALF_CUBE, -HALF_CUBE, -HALF_CUBE], [HALF_CUBE, -HALF_CUBE, -HALF_CUBE]],
  [[HALF_CUBE, -HALF_CUBE, -HALF_CUBE], [HALF_CUBE, -HALF_CUBE, HALF_CUBE]],
  [[HALF_CUBE, -HALF_CUBE, HALF_CUBE], [-HALF_CUBE, -HALF_CUBE, HALF_CUBE]],
  [[-HALF_CUBE, -HALF_CUBE, HALF_CUBE], [-HALF_CUBE, -HALF_CUBE, -HALF_CUBE]],
  [[-HALF_CUBE, HALF_CUBE, -HALF_CUBE], [HALF_CUBE, HALF_CUBE, -HALF_CUBE]],
  [[HALF_CUBE, HALF_CUBE, -HALF_CUBE], [HALF_CUBE, HALF_CUBE, HALF_CUBE]],
  [[HALF_CUBE, HALF_CUBE, HALF_CUBE], [-HALF_CUBE, HALF_CUBE, HALF_CUBE]],
  [[-HALF_CUBE, HALF_CUBE, HALF_CUBE], [-HALF_CUBE, HALF_CUBE, -HALF_CUBE]],
  [[-HALF_CUBE, -HALF_CUBE, -HALF_CUBE], [-HALF_CUBE, HALF_CUBE, -HALF_CUBE]],
  [[HALF_CUBE, -HALF_CUBE, -HALF_CUBE], [HALF_CUBE, HALF_CUBE, -HALF_CUBE]],
  [[HALF_CUBE, -HALF_CUBE, HALF_CUBE], [HALF_CUBE, HALF_CUBE, HALF_CUBE]],
  [[-HALF_CUBE, -HALF_CUBE, HALF_CUBE], [-HALF_CUBE, HALF_CUBE, HALF_CUBE]],
]

function createBoxPositions(): Point3[] {
  const spacing = 1.35
  const positions: Point3[] = []
  const rowOffset = (BOX_LAYOUT.length - 1) / 2

  BOX_LAYOUT.forEach((row, rowIndex) => {
    const columnOffset = (row.length - 1) / 2
    Array.from(row).forEach((cell, columnIndex) => {
      if (cell === '.') return
      positions.push([
        (columnIndex - columnOffset) * spacing,
        cell === '2' ? 0.9 : 0,
        (rowIndex - rowOffset) * spacing,
      ])
    })
  })

  return positions
}

// One merged line-segments geometry for the whole field — every box's edges
// in a single draw call, colored per-vertex instead of per-mesh.
function createBoxFieldGeometry() {
  const positions = createBoxPositions()
  const points: number[] = []
  const colors: number[] = []

  positions.forEach(([x, y, z], boxIndex) => {
    const color = BOX_COLORS[BOX_COLOR_PATTERN[boxIndex % BOX_COLOR_PATTERN.length]]
    CUBE_EDGES.forEach(([start, end]) => {
      points.push(x + start[0], y + start[1], z + start[2], x + end[0], y + end[1], z + end[2])
      colors.push(color.r, color.g, color.b, color.r, color.g, color.b)
    })
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return geometry
}

function BoxField() {
  const groupRef = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  const geometry = useMemo(() => createBoxFieldGeometry(), [])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return
    elapsed.current += delta
    const sway = elapsed.current * 0.6
    group.rotation.y = FIELD_BASE_ROTATION + Math.sin(sway) * THREE.MathUtils.degToRad(0.8)
    group.position.y = FIELD_BASE_Y + Math.sin(sway) * 0.03
  })

  return (
    <group ref={groupRef} position={[0, FIELD_BASE_Y, -10]} rotation={[0, FIELD_BASE_ROTATION, 0]}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial vertexColors toneMapped={false} />
      </lineSegments>
    </group>
  )
}

export default function Lab004() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(to bottom, #0f0f0f 0%, #12143f 50%, #0f0f0f 100%)',
      }}
    >
      <Canvas
        style={{ background: 'transparent', width: '100%', height: '100%' }}
        camera={{ position: [0, 5, 10], fov: 50 }}
      >
        <BoxField />
        <OrbitControls target={[0, FIELD_BASE_Y, -10]} />
      </Canvas>
    </div>
  )
}
