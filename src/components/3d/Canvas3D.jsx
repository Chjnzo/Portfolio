import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Environment } from '@react-three/drei'

export default function Canvas3D({ children, className = '', style = {}, theme = 'tech' }) {
  return (
    <Canvas
      className={className}
      style={{ background: 'transparent', ...style }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Strong ambient so no face is pitch-black */}
      <ambientLight intensity={1.6} />

      {theme === 'tech' ? (
        <>
          <directionalLight position={[5, 8, 6]}  intensity={3.0} color="#ffffff" />
          <directionalLight position={[-4, -2, 4]} intensity={1.2} color="#bfdbfe" />
          <pointLight       position={[0, 0, 4]}   intensity={2.0} color="#ffffff" />
        </>
      ) : (
        <>
          <directionalLight position={[5, 8, 6]}  intensity={2.5} color="#fef08a" />
          <directionalLight position={[-4, 2, 4]}  intensity={1.5} color="#fca5a5" />
          <pointLight       position={[0, 0, 4]}   intensity={1.5} color="#c4b5fd" />
        </>
      )}

      {/* HDRI environment gives metallic/reflective materials something to reflect */}
      <Environment preset="city" />

      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
