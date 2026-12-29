import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import medal from '../assets/medal.png'
import { runScene } from './runScene.js'

function gearShape(outer, inner, teeth, hole) {
  const s = new THREE.Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    ;[[inner, 0], [outer, 0.18], [outer, 0.5], [inner, 0.68]].forEach(([r, t], j) => {
      const x = Math.cos(a + t * step) * r, y = Math.sin(a + t * step) * r
      i === 0 && j === 0 ? s.moveTo(x, y) : s.lineTo(x, y)
    })
  }
  const h = new THREE.Path()
  h.absarc(0, 0, hole, 0, Math.PI * 2, true)
  s.holes.push(h)
  return s
}

// Logo as a real 3D coin inside a rotating gold gear
export default function Medallion3D() {
  const ref = useRef(null)
  useEffect(() => runScene(ref.current, ({ scene, camera }) => {
    camera.position.set(0, 0, 8)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x5a3000, 2.2))
    const sun = new THREE.DirectionalLight(0xffffff, 2.5)
    sun.position.set(3, 4, 5)
    scene.add(sun)

    const gold = new THREE.MeshStandardMaterial({ color: 0xe0ac12, metalness: 0.65, roughness: 0.3 })
    const gear = new THREE.Mesh(
      new THREE.ExtrudeGeometry(gearShape(2.45, 2.15, 22, 1.78), { depth: 0.25, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }),
      gold,
    )
    gear.position.z = -0.15

    const tex = new THREE.TextureLoader().load(medal)
    tex.colorSpace = THREE.SRGBColorSpace
    const coin = new THREE.Group()
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.34, 64), gold)
    body.rotation.x = Math.PI / 2
    const face = new THREE.Mesh(new THREE.CircleGeometry(1.66, 64), new THREE.MeshBasicMaterial({ map: tex, transparent: true }))
    face.position.z = 0.19
    const back = face.clone()
    back.position.z = -0.19
    back.rotation.y = Math.PI
    coin.add(body, face, back)

    const all = new THREE.Group()
    all.add(gear, coin)
    scene.add(all)

    return (t) => {
      gear.rotation.z = t * 0.35
      all.rotation.y = Math.sin(t * 0.7) * 0.55
      all.rotation.x = Math.sin(t * 0.5) * 0.18
      all.position.y = Math.sin(t * 1.2) * 0.08
    }
  }), [])
  return <div ref={ref} className="w-full h-full" role="img" aria-label="Rotating OM Shakti medallion" />
}
