import { useRef, useMemo, Suspense, Component } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Error boundary — shows procedural cube if GLB fails
class ModelBoundary extends Component {
  state = { error: false }
  static getDerivedStateFromError() { return { error: true } }
  render() { return this.state.error ? this.props.fallback : this.props.children }
}

const FACE_COLOR = {
  px: '#06d6a0', nx: '#4361ee',
  py: '#ffd60a', ny: '#f5f5f5',
  pz: '#ef233c', nz: '#fb5607',
}
function pickColor(x, y, z) {
  if (x === 1) return FACE_COLOR.px
  if (x === -1) return FACE_COLOR.nx
  if (y === 1) return FACE_COLOR.py
  if (y === -1) return FACE_COLOR.ny
  if (z === 1) return FACE_COLOR.pz
  return FACE_COLOR.nz
}

function ProceduralMesh() {
  const cubes = useMemo(() => {
    const out = []
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue
          out.push({ key: `${x}${y}${z}`, position: [x * 0.535, y * 0.535, z * 0.535], color: pickColor(x, y, z) })
        }
    return out
  }, [])

  return (
    <>
      {cubes.map(({ key, position, color }) => (
        <mesh key={key} position={position}>
          <boxGeometry args={[0.47, 0.47, 0.47]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.08} />
        </mesh>
      ))}
      <mesh>
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshStandardMaterial color="#0d0108" roughness={1} />
      </mesh>
    </>
  )
}

// GLB model — suspends until loaded
// Model bounding box: exactly 2×2×2 units, perfectly centered
function GLBModel() {
  const { scene } = useGLTF('/models/rubik-cube.glb')
  return <group scale={[0.72, 0.72, 0.72]}><primitive object={scene} /></group>
}

export default function RubikCube({ scrollProgress = 0, hovered = false, entry = false }) {
  const groupRef = useRef()

  useFrame((_state, delta) => {
    const g = groupRef.current
    if (!g) return

    const targetScale = hovered ? 1.12 : 1.0
    g.scale.setScalar(g.scale.x + (targetScale - g.scale.x) * 0.08)

    const resolve = entry ? (hovered ? 0.82 : 0) : scrollProgress
    const speed = 1 - resolve * 0.9
    g.rotation.y += delta * 0.6 * speed
    g.rotation.x += delta * 0.38 * speed
    g.rotation.z += delta * 0.18 * (1 - resolve)

    if (entry && hovered) {
      g.rotation.x *= 0.97
      g.rotation.z *= 0.97
    }

    if (!entry) {
      const tx = -scrollProgress * 2.2
      g.position.x += (tx - g.position.x) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      <ModelBoundary fallback={<ProceduralMesh />}>
        <Suspense fallback={<ProceduralMesh />}>
          <GLBModel />
        </Suspense>
      </ModelBoundary>
    </group>
  )
}

useGLTF.preload('/models/rubik-cube.glb')
