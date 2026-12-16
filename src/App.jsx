import { Canvas } from "@react-three/fiber";

function App() {
  return (
    <div className="h-screen w-full">
      <Canvas background="black">
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
}

export default App;
