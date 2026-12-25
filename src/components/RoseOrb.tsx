import { Canvas } from '@react-three/fiber';

const rings = [
  { radius: 1.88, rotation: [0.35, 0.55, 0] as const, color: '#e5a3c4', angle: 0.7 },
  { radius: 2.12, rotation: [1.12, -0.56, 0] as const, color: '#b4d9aa', angle: 2.2 },
  { radius: 2.35, rotation: [-0.65, -0.82, 0] as const, color: '#d59dbb', angle: -0.4 },
];

export default function RoseOrb() {
  return (
    <Canvas fallback={null} frameloop="demand" camera={{ position: [0, 0, 8.7], fov: 43 }}
      dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 5, 4]} color="#ffd4e7" intensity={2.2} />
      <directionalLight position={[5, -3, -2]} color="#b8dbc0" intensity={1.4} />
      <group rotation={[0.19, -0.28, 0.05]}>
        <mesh rotation={[0.22, 0.37, 0.1]}>
          <icosahedronGeometry args={[1.36, 1]} />
          <meshStandardMaterial color="#6d3855" emissive="#3c182b" emissiveIntensity={0.44} roughness={0.42} flatShading />
          <mesh scale={1.008}>
            <icosahedronGeometry args={[1.36, 1]} />
            <meshBasicMaterial color="#f3afd2" wireframe transparent opacity={0.58} />
          </mesh>
        </mesh>
        {rings.map(({ radius, rotation, color, angle }) => (
          <group key={radius} rotation={[...rotation]}>
            <mesh>
              <torusGeometry args={[radius, 0.008, 5, 100]} />
              <meshBasicMaterial color={color} transparent opacity={0.62} />
            </mesh>
            <mesh position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
              <sphereGeometry args={[0.052, 12, 8]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        ))}
      </group>
    </Canvas>
  );
}
