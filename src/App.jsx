import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Lights } from "./components/Lights";
import { GlowyTileGrid } from "./components/GlowyTileGrid";
import { bloom } from "three/examples/jsm/tsl/display/BloomNode.js";
import { useRenderPipeline } from "@react-three/tsl";

function PostProcessingEffects() {
  useRenderPipeline(({ renderPipeline, passes }) => {
    const sceneColor = passes.scenePass.getTextureNode("output"); // Chain TSL post-processing nodes
    const bloomPass = bloom(sceneColor, 1.5, 0.4, 0.85);
    renderPipeline.outputNode = sceneColor.add(bloomPass);
  });
  return null;
}

function App() {
  return (
    <div className="h-screen w-full">
      <Canvas>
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
        <PostProcessingEffects />
      </Canvas>
    </div>
  );
}

export default App;
