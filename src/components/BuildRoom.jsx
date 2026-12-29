import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SERVICES } from '../config.js'
import { runScene } from './runScene.js'

const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra })
function box(parent, w, h, d, x, y, z, m) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
  mesh.position.set(x, y, z)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}
function pipe(parent, points, r, m) {
  const path = new THREE.CurvePath()
  for (let i = 1; i < points.length; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(...points[i - 1]), new THREE.Vector3(...points[i])))
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(path, 80, r, 10, false), m)
  mesh.castShadow = true
  parent.add(mesh)
  points.slice(1, -1).forEach((p) => {
    const j = new THREE.Mesh(new THREE.SphereGeometry(r * 1.25, 12, 10), m)
    j.position.set(...p)
    parent.add(j)
  })
}

// One group per service, same order as SERVICES. Room: x,z in [-3,3], height 3.6
function buildRoom(scene) {
  const room = new THREE.Group()
  scene.add(room)
  const g = SERVICES.map(() => { const x = new THREE.Group(); room.add(x); return x })

  // shell
  box(room, 6.3, 0.3, 6.3, 0, -0.2, 0, mat(0x2a2620))
  const wall = mat(0xbdb6a8)
  box(room, 6.3, 3.6, 0.15, 0, 1.75, -3.07, wall)
  box(room, 0.15, 3.6, 6.15, -3.07, 1.75, 0.07, wall)

  // 0 tiles
  const tiles = [mat(0xe9e3d6, { roughness: 0.25 }), mat(0xddd4c2, { roughness: 0.25 })]
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) box(g[0], 0.97, 0.06, 0.97, -2.5 + i, -0.02, -2.5 + j, tiles[(i + j) % 2])
  // 1 wood panelling
  const wood = mat(0x8a5a2b, { roughness: 0.5 })
  for (let i = 0; i < 9; i++) box(g[1], 0.12, 3, 0.1, 0.55 + i * 0.27, 1.55, -2.95, wood)
  box(g[1], 2.6, 0.04, 1.7, 0.2, 0.04, 0.6, wood)
  // 2 steel frame + glass partition
  const steel = mat(0x33363d, { metalness: 0.8, roughness: 0.3 })
  ;[1.2, 2.1, 3].forEach((z) => box(g[2], 0.07, 2.7, 0.07, 2.2, 1.35, z - 0.1, steel))
  box(g[2], 0.07, 0.07, 1.87, 2.2, 2.7, 2, steel)
  box(g[2], 0.02, 2.6, 1.8, 2.2, 1.34, 2, mat(0xaad4d6, { transparent: true, opacity: 0.25, roughness: 0.05 }))
  // 3 plumbing + basin
  const copper = mat(0xc87b45, { metalness: 0.7, roughness: 0.3 })
  pipe(g[3], [[-2.9, 0.1, 2.6], [-2.9, 1.7, 2.6], [-2.9, 1.7, 1.6], [-2.9, 0.9, 1.6]], 0.06, copper)
  box(g[3], 0.55, 0.2, 0.8, -2.72, 0.9, 1.9, mat(0xffffff, { roughness: 0.15 }))
  // 4 AC duct + vents
  const duct = mat(0xb9c0c7, { metalness: 0.75, roughness: 0.35 })
  box(g[4], 5.6, 0.36, 0.55, 0.1, 3.08, -2.6, duct)
  for (let i = 0; i < 9; i++) box(g[4], 0.06, 0.4, 0.59, -2.4 + i * 0.62, 3.08, -2.6, steel)
  ;[-1.2, 1.6].forEach((x) => box(g[4], 0.7, 0.14, 0.04, x, 3.05, -2.3, mat(0x1d1f24)))
  // 5 electrical panel + conduits
  box(g[5], 0.1, 0.8, 0.6, -2.94, 1.7, 0.2, mat(0xf2c200, { metalness: 0.3 }))
  pipe(g[5], [[-2.94, 2.1, 0.2], [-2.94, 2.9, 0.2], [-2.94, 2.9, -2.9], [0, 2.75, -2.94]], 0.03, mat(0x1a494c))
  for (let i = 0; i < 4; i++) box(g[5], 0.04, 0.1, 0.09, -2.87, 1.8, 0.02 + i * 0.12, mat(0x222222))
  // 6 false ceiling + cove light (kept open in front so the room stays visible)
  const ceil = mat(0xf7f4ee)
  box(g[6], 6.15, 0.14, 0.8, 0.07, 3.55, -2.6, ceil)
  box(g[6], 0.8, 0.14, 5.35, -2.6, 3.55, 0.47, ceil)
  const glow = new THREE.MeshBasicMaterial({ color: 0xffd36b })
  box(g[6], 5.3, 0.04, 0.05, 0.45, 3.46, -2.2, glow)
  box(g[6], 0.05, 0.04, 5.3, -2.2, 3.46, 0.45, glow)
  const lamp = new THREE.PointLight(0xffc45a, 12, 8)
  lamp.position.set(-1, 2.9, -1)
  g[6].add(lamp)
  // 7 kitchen
  const cab = mat(0x1f2126, { roughness: 0.4 })
  const stone = mat(0xf0ebe0, { roughness: 0.2 })
  box(g[7], 2.6, 0.85, 0.7, -1.55, 0.45, -2.6, cab)
  box(g[7], 2.7, 0.08, 0.78, -1.55, 0.92, -2.57, stone)
  box(g[7], 2.6, 0.7, 0.4, -1.55, 2.15, -2.75, cab)
  for (let i = 0; i < 4; i++) box(g[7], 0.3, 0.03, 0.03, -2.5 + i * 0.65, 0.72, -2.23, mat(0xd9a400, { metalness: 0.8, roughness: 0.3 }))
  box(g[7], 1.5, 0.85, 0.7, -0.6, 0.45, -0.7, cab)
  box(g[7], 1.66, 0.08, 0.86, -0.6, 0.92, -0.7, stone)
  // 8 equipment unit with spinning fan
  box(g[8], 1, 0.8, 0.6, 2.2, 0.45, -1.5, duct)
  const fan = new THREE.Group()
  fan.position.set(2.2, 0.45, -1.18)
  for (let i = 0; i < 4; i++) box(fan, 0.55, 0.11, 0.02, 0, 0, 0, steel).rotation.z = (i * Math.PI) / 4
  g[8].add(fan)
  // 9 painting: fresh coat on both walls + roller
  const paint = mat(0xf3e6c8)
  const coatA = box(g[9], 6.15, 3.55, 0.012, 0.07, 1.77, -2.985, paint)
  const coatB = box(g[9], 0.012, 3.55, 5.95, -2.985, 1.77, 0.02, paint)
  coatA.castShadow = coatB.castShadow = false
  const roller = new THREE.Group()
  const drum = box(roller, 0.7, 0.2, 0.2, 0, 0, 0, mat(0xf2c200))
  drum.rotation.x = 0.4
  box(roller, 0.04, 0.6, 0.04, 0.4, -0.3, 0, steel)
  box(roller, 0.1, 0.4, 0.1, 0.4, -0.75, 0, cab)
  roller.position.set(1.4, 2.2, 0.6)
  roller.rotation.y = -0.5
  g[9].add(roller)

  return { room, groups: g, fan, roller }
}

export default function BuildRoom() {
  const section = useRef(null)
  const canvas = useRef(null)
  const progress = useRef(0)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: section.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => {
        progress.current = s.progress
        setStep(Math.min(SERVICES.length - 1, Math.floor(s.progress * SERVICES.length)))
      },
    })
    const stop = runScene(canvas.current, ({ scene, camera, renderer }) => {
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      scene.add(new THREE.HemisphereLight(0xfff4dc, 0x3a2a12, 1.6))
      const sun = new THREE.DirectionalLight(0xffffff, 2)
      sun.position.set(5, 9, 6)
      sun.castShadow = true
      sun.shadow.mapSize.set(1024, 1024)
      Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 })
      scene.add(sun)
      camera.userData.fit = (aspect) => {
        const d = aspect < 1 ? 17 / Math.max(aspect, 0.55) : 15.5
        camera.position.set(1, 0.6, 1).normalize().multiplyScalar(d)
        camera.position.y += 1.2
        camera.lookAt(0, 1.45, 0)
      }
      const { room, groups, fan, roller } = buildRoom(scene)
      const shown = groups.map(() => 0)

      return (t) => {
        const p = progress.current * groups.length
        groups.forEach((g, i) => {
          const target = i === 0 ? 1 : gsap.utils.clamp(0, 1, (p - i + 0.15) * 1.8)
          shown[i] += (target - shown[i]) * 0.12
          const v = shown[i]
          g.visible = v > 0.01
          g.position.y = (1 - gsap.parseEase('power2.out')(v)) * (i === 9 ? 0 : 3)
          if (i === 9) g.scale.y = Math.max(v, 0.001)
        })
        fan.rotation.z = t * 6
        roller.position.y = 2.2 + Math.sin(t * 2) * 0.5
        room.rotation.y = -0.12 + progress.current * 0.24 + Math.sin(t * 0.4) * 0.03
      }
    })
    return () => { st.kill(); stop() }
  }, [])

  const [name, text] = SERVICES[step]
  return (
    <section id="build" ref={section} className="relative bg-ink text-white" style={{ height: `${SERVICES.length * 55 + 100}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden flex flex-col lg:flex-row">
        <div className="relative z-10 lg:w-[40%] flex flex-col justify-center px-5 sm:px-10 lg:pl-16 pt-6 lg:pt-0">
          <p className="font-script text-4xl sm:text-5xl leading-none">Watch it</p>
          <h2 className="font-serif text-4xl sm:text-5xl xl:text-7xl text-gold-light leading-tight">Come Together</h2>
          <p className="hidden sm:block mt-3 text-white/60 max-w-sm">Scroll to build a room, trade by trade. Ten services, one team.</p>
          <div key={step} className="mt-5 lg:mt-10 border-l-2 border-gold pl-4 min-h-[118px] animate-[rise_.5s_ease]" aria-live="polite">
            <p className="text-gold text-sm tracking-widest">{String(step + 1).padStart(2, '0')} / {SERVICES.length}</p>
            <h3 className="mt-1 text-xl sm:text-2xl font-medium leading-snug">{name}</h3>
            <p className="mt-1 text-sm sm:text-base text-white/60 max-w-sm">{text}</p>
          </div>
          <div className="mt-4 flex gap-1.5 max-w-sm" aria-hidden="true">
            {SERVICES.map((s, i) => <span key={s[0]} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-gold' : 'bg-white/15'}`} />)}
          </div>
        </div>
        <div ref={canvas} className="flex-1 min-h-0" role="img" aria-label="3D room being built service by service" />
      </div>
    </section>
  )
}
