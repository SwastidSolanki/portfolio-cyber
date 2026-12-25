import React, { useRef } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const AbstractShape = ({ onTrigger }: { onTrigger: () => void }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const clickTimes = useRef<number[]>([]);
  const triggered = useRef(false);

  // Click tracking logic (10 clicks within 8 seconds)
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    // Only register primary clicks and stop propagation if needed.
    e.stopPropagation();
    if (triggered.current) return;

    const now = Date.now();
    
    // Filter out clicks older than 8 seconds
    clickTimes.current = clickTimes.current.filter(t => now - t < 8000);
    clickTimes.current.push(now);

    // Click animation (fun punch effect)
    if (meshRef.current) {
      gsap.killTweensOf(meshRef.current.scale);
      gsap.fromTo(meshRef.current.scale, 
        { x: 1.05, y: 1.05, z: 1.05 },
        { x: 1.2, y: 1.2, z: 1.2, duration: 0.4, ease: 'elastic.out(1, 0.3)' }
      );
    }

    if (clickTimes.current.length >= 10) {
      triggered.current = true;
      // Reset so it doesn't fire continuously if user keeps clicking
      clickTimes.current = [];
      onTrigger();
    }
  };

  useFrame((_state, delta) => {
    if (meshRef.current && !triggered.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.55} floatIntensity={0.9}>
      <mesh ref={meshRef} scale={1.2} onClick={handleClick}>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshStandardMaterial color="#092a24" emissive="#104838" emissiveIntensity={0.7} roughness={0.42} metalness={0.35} flatShading />
        <mesh scale={1.015}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color="#82ffbf" wireframe transparent opacity={0.62} />
        </mesh>
      </mesh>
      <Orbits />
    </Float>
  );
};

const orbitPlanes = [
  { x: 0.35, y: 0.55, radius: 2.05, speed: 0.52 },
  { x: 1.12, y: -0.56, radius: 2.31, speed: -0.35 },
  { x: -0.65, y: -0.82, radius: 2.57, speed: 0.27 },
];

const Orbit = ({ plane }: { plane: typeof orbitPlanes[number] }) => {
  const signal = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const angle = clock.elapsedTime * plane.speed;
    signal.current?.position.set(Math.cos(angle) * plane.radius, Math.sin(angle) * plane.radius, 0);
  });
  return (
    <group rotation={[plane.x, plane.y, 0]}>
      <mesh>
        <torusGeometry args={[plane.radius, 0.009, 5, 112]} />
        <meshBasicMaterial color="#55eab1" transparent opacity={0.56} />
      </mesh>
      <mesh ref={signal} position={[plane.radius, 0, 0]}>
        <sphereGeometry args={[0.065, 12, 8]} />
        <meshBasicMaterial color="#b9ffdb" />
      </mesh>
    </group>
  );
};

const Orbits = () => (
  <group>
    {orbitPlanes.map((plane) => <Orbit key={plane.radius} plane={plane} />)}
  </group>
);

const ThreeBackground: React.FC = () => {
  const [isHalted, setIsHalted] = React.useState(false);

  React.useEffect(() => {
    const handleHalt = () => setIsHalted(true);
    const handleResume = () => setIsHalted(false);
    
    window.addEventListener('haltThreeJS', handleHalt);
    window.addEventListener('resumeThreeJS', handleResume);
    return () => {
      window.removeEventListener('haltThreeJS', handleHalt);
      window.removeEventListener('resumeThreeJS', handleResume);
    };
  }, []);

  const triggerSecretSystem = () => {
    // Dispatch the custom event to the global window
    window.dispatchEvent(new CustomEvent('triggerSecretSystem'));
    setIsHalted(true); // Halt self immediately
  };

  if (isHalted) return null; // Unmount entirely to preserve performance

  return (
    <div data-cyber-scene style={{ position: 'absolute', top: '10vh', right: '0', width: '45vw', height: '80vh', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas 
        fallback={null}
        camera={{ position: [0, 0, 8], fov: 45 }} 
        style={{ pointerEvents: 'auto' }}
        gl={{ 
          powerPreference: "high-performance",
          antialias: true,
          alpha: true
        }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 5, 5]} intensity={2.1} color="#9fffce" />
        <directionalLight position={[-5, -2, -3]} intensity={1.6} color="#27e5cf" />
        
        <AbstractShape onTrigger={triggerSecretSystem} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          maxPolarAngle={Math.PI / 2 + 0.5}
          minPolarAngle={Math.PI / 2 - 0.5}
        />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
