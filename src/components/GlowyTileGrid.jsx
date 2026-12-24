import { Center, Merged, useGLTF } from "@react-three/drei";

export function GlowyTileGrid(props) {
  const { nodes } = useGLTF("/glowy-tiles.glb");
  const rows = 6;
  const cols = 8;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const spacing = 2;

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
