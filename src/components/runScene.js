import * as THREE from 'three'

// Shared three.js boilerplate: sizing, pause when off-screen, cleanup, no-WebGL fallback
export function runScene(el, setup) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch {
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  el.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const tick = setup({ scene, camera, renderer })

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = el
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.userData.fit?.(w / h)
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  let visible = true
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(el)
  const start = performance.now()
  renderer.setAnimationLoop(() => {
    if (!visible) return
    tick(still ? 0 : (performance.now() - start) / 1000)
    renderer.render(scene, camera)
  })

  return () => {
    renderer.setAnimationLoop(null)
    ro.disconnect()
    io.disconnect()
    scene.traverse((o) => {
      o.geometry?.dispose()
      ;[].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose() })
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
}
