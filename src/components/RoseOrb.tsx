import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useInView } from 'framer-motion';
import type { Group, Mesh } from 'three';

const rings = [
  { radius: 1.88, rotation: [0.35, 0.55, 0] as const, color: '#e5a3c4', angle: 0.7 },
  { radius: 2.12, rotation: [1.12, -0.56, 0] as const, color: '#b4d9aa', angle: 2.2 },
  { radius: 2.35, rotation: [-0.65, -0.82, 0] as const, color: '#d59dbb', angle: -0.4 },
];

function OrbitRing({ ring, animate, speed }: { ring: typeof rings[number]; animate: boolean; speed: number }) {
  const satellite = useRef<Mesh>(null);
  const angle = useRef(ring.angle);
  useFrame((_, delta) => {
    if (!animate || !satellite.current) return;
    angle.current += Math.min(delta, 0.05) * speed;
    satellite.current.position.set(Math.cos(angle.current) * ring.radius, Math.sin(angle.current) * ring.radius, 0);
  });

  return (
    <group rotation={[...ring.rotation]}>
      <mesh>
        <torusGeometry args={[ring.radius, 0.008, 5, 100]} />
        <meshBasicMaterial color={ring.color} transparent opacity={0.62} />
      </mesh>
      <mesh ref={satellite} position={[Math.cos(ring.angle) * ring.radius, Math.sin(ring.angle) * ring.radius, 0]}>
        <sphereGeometry args={[0.052, 12, 8]} />
        <meshBasicMaterial color={ring.color} />
      </mesh>
    </group>
  );
}

function Orb({ animate }: { animate: boolean }) {
  const shell = useRef<Mesh>(null);
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    if (!animate || !shell.current || !group.current) return;
    const step = Math.min(delta, 0.05);
    elapsed.current += step;
    shell.current.rotation.y += step * 0.21;
    shell.current.rotation.x += step * 0.08;
    group.current.position.y = Math.sin(elapsed.current * 0.92) * 0.11;
  });

  return (
    <group ref={group} rotation={[0.19, -0.28, 0.05]}>
      <mesh ref={shell} rotation={[0.22, 0.37, 0.1]}>
        <icosahedronGeometry args={[1.36, 1]} />
        <meshStandardMaterial color="#6d3855" emissive="#3c182b" emissiveIntensity={0.44} roughness={0.42} flatShading />
        <mesh scale={1.008}>
          <icosahedronGeometry args={[1.36, 1]} />
          <meshBasicMaterial color="#f3afd2" wireframe transparent opacity={0.58} />
        </mesh>
      </mesh>
      {rings.map((ring, i) => (
        <OrbitRing key={ring.radius} ring={ring} animate={animate} speed={i === 1 ? -0.48 : 0.45 - i * 0.12} />
      ))}
    </group>
  );
}

export default function RoseOrb({ animate }: { animate: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const active = useInView(viewport) && animate;

  return (
    <div ref={viewport} style={{ width: '100%', height: '100%', cursor: 'grab' }}>
      <Canvas fallback={null} frameloop={active ? 'always' : 'demand'} camera={{ position: [0, 0, 8.7], fov: 43 }}
      dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[-4, 5, 4]} color="#ffd4e7" intensity={2.2} />
        <directionalLight position={[5, -3, -2]} color="#b8dbc0" intensity={1.4} />
        <Orb animate={active} />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping={animate} rotateSpeed={0.65} />
      </Canvas>
    </div>
  );
}
