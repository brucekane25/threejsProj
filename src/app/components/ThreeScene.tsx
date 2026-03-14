"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import Torus from "./Torus"
import Stars from "./Stars"
import Moon from "./Moon"
import { OrbitControls } from "@react-three/drei"
import { Vector3 } from "three"


function CameraAnimation() {
  const { camera } = useThree();

  useFrame(() => {
    camera.rotation.z -= 0.001;
    camera.position.x -= 0.01;
    camera.position.z += 0.01;
    // camera.rotation.y += 0.01;
    // camera.rotation.z += 0.01;
  });

  return null;
}
const ThreeScene = () => {
  return (

    <Canvas  style={{height:'100vh'}}  camera={{position:[0,0,30]}}>
        <ambientLight intensity={0.5}/>
        <pointLight position={[5,0,1]}/>
        <axesHelper/>
        <gridHelper args={[100,100]}/>
        <Torus/>
        <Stars/>
        {/* <Moon/> */}
        <CameraAnimation/>
        <OrbitControls/>
    </Canvas>
  )
}

export default ThreeScene
