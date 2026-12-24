import { Center, Merged, useGLTF } from "@react-three/drei";
import { useEffect } from "react";

export function GlowyTileGrid(props) {
  const { nodes, materials } = useGLTF("/glowy-tiles.glb");
  const rows = 6;
  const cols = 8;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const spacing = 2;

  useEffect(() => {
    // oxlint-disable-next-line react/immutability
    materials["Material.001"].emissiveIntensity = 2;
  }, [materials]);

  return (
    <Center>
      <Merged meshes={nodes} {...props}>
        {({ Cube_1, Cube_2 }) => (
          <>
            {grid.map((_, i) =>
              grid[i].map((_, j) => (
                <group
                  key={j * cols + i}
                  position={[j * spacing, 0, i * spacing]}
                >
                  <Cube_1 />
                  <Cube_2 />
                </group>
              )),
            )}
          </>
        )}
      </Merged>
    </Center>
  );
}

useGLTF.preload("/glowy-tiles.glb");
