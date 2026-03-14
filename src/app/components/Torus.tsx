"use client"
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

const Torus = () => {
  const mesh = useRef<any>(null)

  useFrame(() => {
    mesh.current.rotation.x += 0.01;
    // mesh.current.rotation.y += 0.01;
    mesh.current.rotation.z += 0;
  }
  )

  return (
  <mesh ref={mesh}>
    <torusGeometry args={[3,1,32,100]}/> 
    <meshStandardMaterial color='tomato'/>
    
  </mesh>
  )
}

export default Torus
