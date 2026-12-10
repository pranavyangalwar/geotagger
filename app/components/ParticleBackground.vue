<template>
  <canvas
    v-if="mounted"
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-50 dark:opacity-80"
  />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import * as THREE from 'three'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const mounted = ref(false)

let renderer: any = null
let scene: any = null
let camera: any = null
let particles: any = null
let lines: any = null
let raf = 0
let disposed = false
const mouse = { x: 0, y: 0 }

let onResize: (() => void) | null = null
let onMouseMove: ((e: MouseEvent) => void) | null = null
let onVisibility: (() => void) | null = null

onMounted(async () => {
  mounted.value = true
  await nextTick()
  if (!canvasRef.value || disposed) return

  const canvas = canvasRef.value
  const width = window.innerWidth
  const height = window.innerHeight

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100)
  camera.position.z = 3

  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)

  const count = 110
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 6

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particles = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ size: 0.022, color: 0x10b981, transparent: true, opacity: 0.7 }),
  )
  scene.add(particles)

  lines = new THREE.LineSegments(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.14 }),
  )
  scene.add(lines)

  onMouseMove = (e: MouseEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
  }
  onResize = () => {
    if (!renderer || !camera) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }
  onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(raf)
    else animate()
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', onVisibility)

  animate()
})

function connect() {
  if (!particles || !lines) return
  const pos = particles.geometry.attributes.position.array as Float32Array
  const count = pos.length / 3
  const linePos: number[] = []
  const threshold = 1.5
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = pos[i * 3] - pos[j * 3]
      const dy = pos[i * 3 + 1] - pos[j * 3 + 1]
      const dz = pos[i * 3 + 2] - pos[j * 3 + 2]
      if (dx * dx + dy * dy + dz * dz < threshold * threshold) {
        linePos.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2])
      }
    }
  }
  lines.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePos), 3))
}

let t = 0
function animate() {
  if (disposed) return
  raf = requestAnimationFrame(animate)
  t += 0.004
  if (particles) {
    particles.rotation.y = t
    particles.rotation.x = Math.sin(t * 2) * 0.08
  }
  if (camera) {
    camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.04
    camera.position.y += (-mouse.y * 0.4 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  }
  connect()
  renderer?.render(scene, camera)
}

onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(raf)
  if (onMouseMove) window.removeEventListener('mousemove', onMouseMove)
  if (onResize) window.removeEventListener('resize', onResize)
  if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
  renderer?.dispose()
  renderer = null
})
</script>
