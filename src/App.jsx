import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Lights } from "./components/Lights";
import { GlowyTileGrid } from "./components/GlowyTileGrid";

function App() {
  return (
    <div className="h-screen w-full">
      <Canvas background="black">
        <ambientLight intensity={0.5} />
        <Lights />
        <PerspectiveCamera
          makeDefault={true}
          far={100}
          near={0.1}
          fov={22.895}
          position={[-0.021, 29.225, 0.046]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
        <GlowyTileGrid />
        {/* <OrbitControls /> */}
      </Canvas>
    </div>
  );
}

export default App;
