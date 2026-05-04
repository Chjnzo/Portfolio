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

function ProceduralMesh() {
  const edgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.64, 1.64, 1.64)),
    []
  )
  return (
    <>
      <mesh>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color="#c8c8c8" metalness={0.96} roughness={0.04} />
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.65} />
      </lineSegments>
    </>
  )
}

// GLB model — suspends until loaded
// Model bounding box: ~3.02 units wide, center offset (0.3, 0.1, -0.555)
function GLBModel() {
  const { scene } = useGLTF('/models/mirror-cube.glb')
  return (
    <group
      scale={[0.48, 0.48, 0.48]}
      position={[-0.3, -0.1, 0.555]}
    >
      <primitive object={scene} />
    </group>
  )
}

export default function MirrorCube({ scrollProgress = 0, hovered = false, entry = false }) {
  const groupRef = useRef()

  useFrame((_state, delta) => {
    const g = groupRef.current
    if (!g) return

    const targetScale = hovered ? 1.12 : 1.0
    g.scale.setScalar(g.scale.x + (targetScale - g.scale.x) * 0.08)

    const resolve = entry ? (hovered ? 0.82 : 0) : scrollProgress
    const speed = 1 - resolve * 0.9
    g.rotation.y += delta * 0.55 * speed
    g.rotation.x += delta * 0.22 * speed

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

useGLTF.preload('/models/mirror-cube.glb')
