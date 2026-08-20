import { Component, Suspense, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'

function resolveThemeColors() {
  const styles = getComputedStyle(document.documentElement)
  return {
    text: styles.getPropertyValue('--color-page-text').trim(),
    muted: styles.getPropertyValue('--color-page-muted').trim(),
  }
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

function WireframeShape() {
  const group = useRef<Group>(null)
  const [colors, setColors] = useState(resolveThemeColors)

  useEffect(() => {
    const observer = new MutationObserver(() => setColors(resolveThemeColors()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.15
      group.current.rotation.x += delta * 0.045
    }
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color={colors.text} wireframe transparent opacity={0.8} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color={colors.muted} transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function HeroScene() {
  const [supported] = useState(() => {
    if (typeof window === 'undefined') return false
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const small = window.matchMedia('(max-width: 767px)').matches
    return !coarse && !small && isWebGLAvailable()
  })

  if (!supported) return null

  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 4.4], fov: 50 }}
      >
        <Suspense fallback={null}>
          <WireframeShape />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  )
}