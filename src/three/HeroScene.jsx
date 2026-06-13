import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Module-level pointer state (the canvas itself is pointer-events:none,
// so we read the mouse from the window and drive a parallax from it).
const pointer = { x: 0, y: 0 }

function useWindowPointer() {
  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
}

// Deterministic PRNG (mulberry32) — pure, so positions are stable across
// renders and the render stays side-effect free.
function makeRng(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// A drifting cloud of gold dust.
function GoldDust({ count = 420 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const rng = makeRng(0x9e3779b9)
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4.5 + rng() * 7
      const theta = rng() * Math.PI * 2
      const phi = Math.acos(2 * rng() - 1)
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      p[i * 3 + 2] = r * Math.cos(phi)
    }
    return p
  }, [count])

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.025
      ref.current.rotation.x += dt * 0.008
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#d4b65f"
        size={0.055}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  )
}

function FloatingShape({ position, color, wireframe = false, scale = 1, speed = 1.4, children }) {
  return (
    <Float speed={speed} rotationIntensity={1.1} floatIntensity={1.6}>
      <mesh position={position} scale={scale}>
        {children}
        <meshStandardMaterial
          color={color}
          wireframe={wireframe}
          metalness={0.65}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  const group = useRef()
  useFrame(() => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.35, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.22, 0.05)
  })

  return (
    <group ref={group}>
      <GoldDust />
      {/* Gold octahedron */}
      <FloatingShape position={[3.4, 1.2, -1]} color="#c9a84c" scale={0.9} speed={1.2}>
        <octahedronGeometry args={[1, 0]} />
      </FloatingShape>
      {/* Emerald wireframe icosahedron */}
      <FloatingShape position={[-3.6, -0.6, -2]} color="#2f9e74" wireframe scale={1.15} speed={1.6}>
        <icosahedronGeometry args={[1, 0]} />
      </FloatingShape>
      {/* Gold torus (a ring — nods to balance/seal) */}
      <FloatingShape position={[-2.6, 2.2, -3]} color="#e2cd8b" scale={0.7} speed={1}>
        <torusGeometry args={[1, 0.34, 16, 40]} />
      </FloatingShape>
      {/* Small gold wire dodecahedron */}
      <FloatingShape position={[2.6, -1.9, -2]} color="#d4b65f" wireframe scale={0.8} speed={1.8}>
        <dodecahedronGeometry args={[1, 0]} />
      </FloatingShape>
    </group>
  )
}

export default function HeroScene() {
  useWindowPointer()
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 52 }}
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[8, 8, 8]} intensity={1.3} color="#e2cd8b" />
      <pointLight position={[-8, -4, -4]} intensity={0.7} color="#1a6b50" />
      <Scene />
    </Canvas>
  )
}
