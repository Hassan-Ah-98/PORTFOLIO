'use client'

import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { Suspense } from 'react'

/**
 * 3D Scene Component - Client-side only
 * 
 * This component contains the Three.js 3D scene with an animated sphere.
 * It's separated to ensure proper client-side rendering.
 */

// 3D Animated Sphere Component
function AnimatedSphere() {
  return (
    <Sphere visible args={[1, 100, 200]} scale={2.5}>
      <MeshDistortMaterial
        color="#06b6d4"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  )
}

export default function Scene3D() {
  const [mounted, setMounted] = useState(false)

  // Ensure component only renders on client
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
        <div className="text-primary animate-pulse">Loading 3D Scene...</div>
      </div>
    )
  }

  return (
    <div className="h-[400px] sm:h-[500px] lg:h-[600px] relative">
      {/* 3D Canvas Container */}
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#10b981" />
          
          {/* 3D Sphere with distortion effect */}
          <AnimatedSphere />
          
          {/* Controls for mouse interaction */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        </Suspense>
      </Canvas>

      {/* Glow effect behind 3D element */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
      </div>
    </div>
  )
}
