"use client"

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

// Bloom (post-processing) só no desktop: no celular é o maior custo de GPU.
// Carregado sob demanda para nem baixar esse código no mobile.
const HeroEffects = lazy(() => import("./HeroEffects"))

function useIsMobile() {
  const [isMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches
  )
  return isMobile
}

function CoreShape({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.4, 1), [])

  const material = useMemo(
    () =>
      isMobile
        ? // Material padrão no celular: o físico com clearcoat pesa no fragment shader
          new THREE.MeshStandardMaterial({
            color: "#00C853",
            emissive: "#00C853",
            emissiveIntensity: 0.35,
            metalness: 0.85,
            flatShading: true,
            roughness: 0.2,
          })
        : new THREE.MeshPhysicalMaterial({
            color: "#00C853",
            emissive: "#00C853",
            emissiveIntensity: 0.4,
            metalness: 0.9,
            flatShading: true,
            roughness: 0.15,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
          }),
    [isMobile]
  )

  useFrame((state, delta) => {
    if (!meshRef.current) return
    const d = Math.min(delta, 0.05)
    meshRef.current.rotation.x += d * 0.15
    meshRef.current.rotation.y += d * 0.2

    const targetX = state.pointer.y * 0.15
    const targetY = state.pointer.x * 0.15
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.02
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.02

    // Flutuação (antes vinha do drei/Float; inline evita baixar a lib inteira)
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.1
  })

  return <mesh ref={meshRef} geometry={geometry} material={material} />
}

function OrbitRings({ isMobile }: { isMobile: boolean }) {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  const geometry = useMemo(
    () =>
      isMobile
        ? new THREE.TorusGeometry(2.2, 0.03, 8, 64)
        : new THREE.TorusGeometry(2.2, 0.03, 16, 100),
    [isMobile]
  )

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00E676",
        transparent: true,
        opacity: 0.3,
      }),
    []
  )

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += d * 0.3
      ring1Ref.current.rotation.y += d * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= d * 0.2
      ring2Ref.current.rotation.y += d * 0.4
    }
  })

  return (
    <>
      <mesh
        ref={ring1Ref}
        geometry={geometry}
        material={material}
        rotation={[Math.PI / 3, 0, 0]}
      />
      <mesh
        ref={ring2Ref}
        geometry={geometry}
        material={material}
        rotation={[0, Math.PI / 4, 0]}
      />
    </>
  )
}

function Particles({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const positions = useMemo(() => {
    const pos: THREE.Vector3[] = []
    // Gerador pseudoaleatório determinístico (mulberry32): mesma nuvem em toda renderização
    let seed = 1234567
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      const radius = 5 + rand() * 2
      pos.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      )
    }
    return pos
  }, [count])

  const particleGeometry = useMemo(
    () => new THREE.SphereGeometry(0.02, 6, 6),
    []
  )

  const particleMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#69F0AE",
        transparent: true,
        opacity: 0.7,
      }),
    []
  )

  const instancedMesh = useMemo(() => {
    const m = new THREE.InstancedMesh(
      particleGeometry,
      particleMaterial,
      count
    )
    for (let i = 0; i < count; i++) {
      dummy.position.copy(positions[i])
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.instanceMatrix.needsUpdate = true
    return m
  }, [particleGeometry, particleMaterial, positions, dummy, count])

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += Math.min(delta, 0.05) * 0.02
    }
  })

  return <primitive ref={meshRef} object={instancedMesh} />
}

export default function Hero3D() {
  const isMobile = useIsMobile()
  const wrapRef = useRef<HTMLDivElement>(null)
  // Pausa a renderização quando o hero sai da tela ou a aba fica oculta:
  // rolando o resto da página, a GPU do celular fica livre.
  const [active, setActive] = useState(true)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let visible = true
    const update = () => setActive(visible && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { threshold: 0.02 }
    )
    observer.observe(el)
    document.addEventListener("visibilitychange", update)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  return (
    <div ref={wrapRef} className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 8.5 : 7.5], fov: 45 }}
        // Celular renderiza em 1x (antes até 2x = 4x os pixels); desktop até 1.75x
        dpr={isMobile ? 1 : [1, 1.75]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: !isMobile, alpha: false, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "#0A0A0A" }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={["#0A0A0A"]} />
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#00C853" />
          <pointLight position={[-5, -5, -5]} intensity={1} color="#00E676" />
          <CoreShape isMobile={isMobile} />
          <OrbitRings isMobile={isMobile} />
          <Particles count={isMobile ? 90 : 250} />
          {!isMobile && (
            <Suspense fallback={null}>
              <HeroEffects />
            </Suspense>
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
