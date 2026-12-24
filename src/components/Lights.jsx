export function Lights() {
  return (
    <group>
      <pointLight
        intensity={50}
        decay={2}
        position={[-5.377, 5.904, 2.165]}
        rotation={[-1.839, 0.602, 1.932]}
      />

      <pointLight
        intensity={50}
        decay={2}
        position={[3.587, 5.904, 1.958]}
        rotation={[-1.839, 0.602, 1.932]}
      />

      <pointLight
        intensity={50}
        decay={2}
        position={[6.047, 5.904, -3.02]}
        rotation={[-1.839, 0.602, 1.932]}
      />

      <pointLight
        intensity={50}
        decay={2}
        position={[-4.354, 5.904, -3.139]}
        rotation={[-1.839, 0.602, 1.932]}
      />
    </group>
  );
}
