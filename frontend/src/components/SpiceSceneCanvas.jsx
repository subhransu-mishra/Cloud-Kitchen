import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Ambient 3D Spice & Ember Scene built directly with Three.js.
 * Renders subtle golden saffron spheres, faceted cardamom/clove-inspired polyhedra,
 * and floating brass/gold rings that respond smoothly to mouse movement.
 * Automatically disables heavy motion when prefers-reduced-motion is enabled.
 */
export default function SpiceSceneCanvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      // Gracefully fall back if WebGL is unavailable
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75)

    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.z = 11

    // Warm editorial lighting
    const ambientLight = new THREE.AmbientLight(0xfff6e9, 0.65)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xf3c978, 2.1)
    keyLight.position.set(5, 6, 7)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0xb8384f, 3.2, 22)
    rimLight.position.set(-5, -3, 4)
    scene.add(rimLight)

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9a441,
      metalness: 0.82,
      roughness: 0.24,
    })

    const burgundyMaterial = new THREE.MeshStandardMaterial({
      color: 0x8d2339,
      metalness: 0.45,
      roughness: 0.35,
    })

    const creamMaterial = new THREE.MeshStandardMaterial({
      color: 0xfff0d6,
      metalness: 0.2,
      roughness: 0.55,
    })

    // Subtle brass halo rings framing the hero dish
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.55, 0.018, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0xd9a441,
        transparent: true,
        opacity: 0.28,
      })
    )
    outerRing.position.set(2.5, 0.15, -1.8)
    outerRing.rotation.set(0.55, -0.35, 0.2)
    scene.add(outerRing)

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.012, 12, 80),
      new THREE.MeshBasicMaterial({
        color: 0xfff6e9,
        transparent: true,
        opacity: 0.14,
      })
    )
    innerRing.position.set(2.5, 0.15, -1.4)
    innerRing.rotation.set(-0.35, 0.5, 0.4)
    scene.add(innerRing)

    // Floating sculpted spice-inspired 3D objects
    const group = new THREE.Group()
    scene.add(group)

    const spiceSpecs = [
      { pos: [-5.1, 2.5, -1.2], scale: 0.24, geo: 'octa', mat: goldMaterial, speed: 0.7 },
      { pos: [-4.2, -2.4, -0.4], scale: 0.16, geo: 'sphere', mat: creamMaterial, speed: 1.0 },
      { pos: [-1.4, 3.0, -2.0], scale: 0.18, geo: 'dodeca', mat: burgundyMaterial, speed: 0.6 },
      { pos: [0.4, -2.7, -1.1], scale: 0.2, geo: 'torus', mat: goldMaterial, speed: 0.85 },
      { pos: [5.2, 2.2, -0.8], scale: 0.26, geo: 'dodeca', mat: goldMaterial, speed: 0.55 },
      { pos: [5.6, -1.9, -1.6], scale: 0.22, geo: 'octa', mat: burgundyMaterial, speed: 0.75 },
      { pos: [4.2, 3.1, -2.2], scale: 0.13, geo: 'sphere', mat: creamMaterial, speed: 1.15 },
      { pos: [1.5, 2.8, -0.7], scale: 0.11, geo: 'sphere', mat: goldMaterial, speed: 0.95 },
    ]

    const floatingMeshes = spiceSpecs.map((spec, idx) => {
      let geometry
      if (spec.geo === 'octa') {
        geometry = new THREE.OctahedronGeometry(spec.scale, 0)
      } else if (spec.geo === 'dodeca') {
        geometry = new THREE.DodecahedronGeometry(spec.scale, 0)
      } else if (spec.geo === 'torus') {
        geometry = new THREE.TorusGeometry(spec.scale, spec.scale * 0.28, 12, 32)
      } else {
        geometry = new THREE.SphereGeometry(spec.scale, 18, 18)
      }
      const mesh = new THREE.Mesh(geometry, spec.mat)
      mesh.position.set(...spec.pos)
      mesh.userData = {
        baseY: spec.pos[1],
        baseX: spec.pos[0],
        speed: spec.speed,
        phase: idx * 1.1,
      }
      group.add(mesh)
      return mesh
    })

    // Fine warm golden spice dust particles
    const particleCount = 110
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xf1c76e,
      size: 0.045,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    const pointer = { x: 0, y: 0 }
    const targetPointer = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    let frameId
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      pointer.x += (targetPointer.x - pointer.x) * 0.045
      pointer.y += (targetPointer.y - pointer.y) * 0.045

      outerRing.rotation.z = elapsed * 0.09 + pointer.x * 0.25
      outerRing.rotation.x = 0.55 + pointer.y * 0.16
      innerRing.rotation.z = -elapsed * 0.12 - pointer.x * 0.18
      innerRing.rotation.y = 0.5 + pointer.x * 0.22

      // Gently shift rings toward center on mobile viewports
      const isCompact = (container.clientWidth || window.innerWidth) < 1024
      const ringTargetX = isCompact ? 0 : 2.5
      outerRing.position.x = ringTargetX
      innerRing.position.x = ringTargetX

      floatingMeshes.forEach((mesh) => {
        const { baseY, baseX, speed, phase } = mesh.userData
        mesh.position.y = baseY + Math.sin(elapsed * speed + phase) * 0.26
        mesh.position.x = baseX + Math.cos(elapsed * speed * 0.5 + phase) * 0.12
        mesh.rotation.x = elapsed * 0.32 * speed + phase
        mesh.rotation.y = elapsed * 0.44 * speed
      })

      group.position.x = pointer.x * 0.45
      group.position.y = pointer.y * 0.32
      particles.rotation.y = elapsed * 0.02 + pointer.x * 0.05
      particles.rotation.x = pointer.y * 0.04

      renderer.render(scene, camera)
      if (!prefersReduced) {
        frameId = window.requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      floatingMeshes.forEach((m) => m.geometry.dispose())
      goldMaterial.dispose()
      burgundyMaterial.dispose()
      creamMaterial.dispose()
      outerRing.geometry.dispose()
      outerRing.material.dispose()
      innerRing.geometry.dispose()
      innerRing.material.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-hidden"
    />
  )
}
