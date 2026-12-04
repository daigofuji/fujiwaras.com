import { useEffect, useRef, useState } from 'react'
import { forceCenter, forceCollide, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force'
import type { SimulationNodeDatum } from 'd3-force'
import '../lab.css'

const NODE_COUNT = 60
const RADIUS = 8

// Each lever is one d3 force. Slider value = that force's main setting.
const LEVERS = [
  { key: 'charge', label: 'forceManyBody', hint: 'push apart (−) or attract (+)', min: -100, max: 30, step: 1, value: -30 },
  { key: 'center', label: 'forceCenter', hint: 'slide the whole group to the middle', min: 0, max: 1, step: 0.05, value: 1 },
  { key: 'collide', label: 'forceCollide', hint: 'radius balls can’t overlap', min: 0, max: 30, step: 1, value: 10 },
  { key: 'pull', label: 'forceX / forceY', hint: 'pull each ball in (+) or push out (−)', min: -0.2, max: 0.2, step: 0.01, value: 0.05 },
] as const

type LeverKey = (typeof LEVERS)[number]['key']
type Ball = SimulationNodeDatum

// d3 writes x, y, vx, vy onto these objects, so positions survive lever changes.
const nodes: Ball[] = Array.from({ length: NODE_COUNT }, () => ({}))

export default function Lab005() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [levers, setLevers] = useState(
    () => Object.fromEntries(LEVERS.map((l) => [l.key, l.value])) as Record<LeverKey, number>,
  )

  // A fresh simulation per lever change is the simplest mental model:
  // same balls, new forces, reheat.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const circles = svg.querySelectorAll('circle')

    const simulation = forceSimulation(nodes)
      .force('charge', forceManyBody<Ball>().strength(levers.charge))
      .force('collide', forceCollide<Ball>(levers.collide))
      .alpha(0.5)
      .on('tick', () => {
        // Write straight to the DOM; React doesn't re-render every frame.
        nodes.forEach((node, i) => {
          circles[i].setAttribute('cx', String(node.x))
          circles[i].setAttribute('cy', String(node.y))
        })
      })

    // Center-based forces need the screen size, so they're reset on resize.
    const center = () => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      simulation
        // forceCenter moves the group's average; forceX/Y tugs every ball.
        .force('center', forceCenter<Ball>(cx, cy).strength(levers.center))
        .force('x', forceX<Ball>(cx).strength(levers.pull))
        .force('y', forceY<Ball>(cy).strength(levers.pull))
        .alpha(0.3)
        .restart()
    }
    center()
    window.addEventListener('resize', center)

    return () => {
      simulation.stop()
      window.removeEventListener('resize', center)
    }
  }, [levers])

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#f7f4ec', color: '#1a2a44', font: '13px/1.4 system-ui, sans-serif' }}>
      <svg ref={svgRef} style={{ display: 'block', width: '100%', height: '100%' }}>
        <g fill="#1a2a44">
          {nodes.map((_, i) => <circle key={i} r={RADIUS} />)}
        </g>
      </svg>

      <form style={{ position: 'absolute', left: 16, bottom: 16, display: 'grid', gap: 10, padding: 12, background: 'rgba(247, 244, 236, 0.9)' }}>
        {/* Native <details>: toggle is keyboard-accessible with zero state. */}
        <details>
          <summary style={{ cursor: 'pointer' }}>Code</summary>
          <pre style={{ margin: '8px 0 0', font: '12px/1.5 ui-monospace, monospace', overflowX: 'auto' }}>
            <code>{`forceSimulation(nodes)
  .force('charge', forceManyBody().strength(${levers.charge}))
  .force('center', forceCenter(cx, cy).strength(${levers.center}))
  .force('collide', forceCollide(${levers.collide}))
  .force('x', forceX(cx).strength(${levers.pull}))
  .force('y', forceY(cy).strength(${levers.pull}))`}</code>
          </pre>
        </details>
        {LEVERS.map((lever) => (
          <label key={lever.key} style={{ display: 'grid' }}>
            <span>
              <strong>{lever.label}</strong> {levers[lever.key]} <span style={{ opacity: 0.6 }}>{lever.hint}</span>
            </span>
            <input
              type="range"
              min={lever.min}
              max={lever.max}
              step={lever.step}
              value={levers[lever.key]}
              onChange={(e) => setLevers((prev) => ({ ...prev, [lever.key]: Number(e.target.value) }))}
            />
          </label>
        ))}
      </form>
    </div>
  )
}
