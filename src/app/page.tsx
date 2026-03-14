import Image from "next/image";
import Scene from "./components/Scene";
import ThreeScene from "./components/ThreeScene";

export default function Home() {
  return (
    
    <div className="flex flex-col min-w-screen min-h-screen">
      {/* <Scene /> */}
      <ThreeScene/> 
    </div>
  );
}
