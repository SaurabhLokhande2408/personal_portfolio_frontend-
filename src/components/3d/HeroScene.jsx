import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { Scene } from './Scene';
import { ParticleSystem } from './ParticleSystem';

const ORBIT_NODES = [
  { label: 'AI / ML', color: '#8b5cf6', radius: 2.35, speed: 0.42, phase: 0.2, tilt: 0.35 },
  { label: 'SYSTEMS', color: '#3b82f6', radius: 2.75, speed: 0.31, phase: 2.1, tilt: -0.4 },
  { label: 'AGENTS', color: '#22d3ee', radius: 2.55, speed: 0.36, phase: 4.1, tilt: 0.2 },
  { label: 'CLOUD', color: '#818cf8', radius: 3.05, speed: 0.25, phase: 5.2, tilt: -0.2 },
];

function HeroCore({ reducedMotion, isMobile }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const nodeRefs = useRef([]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.24;
      const targetY = state.pointer.x * 0.36 + (reducedMotion ? 0 : t * 0.14);
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(1, delta * 3);
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * Math.min(1, delta * 3);
    }
    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.18;
      if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.22;
    }
    ORBIT_NODES.forEach((node, idx) => {
      const mesh = nodeRefs.current[idx];
      if (!mesh) return;
      const angle = (reducedMotion ? 0 : t * node.speed) + node.phase;
      mesh.position.set(
        Math.cos(angle) * node.radius,
        Math.sin(angle) * node.radius * Math.sin(node.tilt) + Math.cos(angle * 0.7) * 0.2,
        Math.sin(angle) * node.radius
      );
    });
  });

  return (
    <>
      <ParticleSystem count={isMobile ? 75 : 180} radius={7.5} reducedMotion={reducedMotion} />
      <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={reducedMotion ? 0 : 0.2} floatIntensity={reducedMotion ? 0 : 0.45}>
        <group ref={groupRef} scale={isMobile ? 0.76 : 1}>
          {/* Central glowing core */}
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#22d3ee"
              emissiveIntensity={0.45}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {/* Outer geodesic wireframe lattice */}
          <mesh>
            <icosahedronGeometry args={[1.42, 1]} />
            <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.38} />
          </mesh>

          {/* Inner rotating technical ring */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[2.35, 0.014, 12, 84]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.42} />
          </mesh>

          {/* Secondary orbital ring */}
          <mesh ref={ring2Ref} rotation={[Math.PI / 2.2, -0.5, 0.2]}>
            <torusGeometry args={[2.85, 0.011, 12, 84]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.38} />
          </mesh>

          {/* Orbiting domain nodes */}
          {ORBIT_NODES.map((node, idx) => (
            <group key={node.label} ref={(el) => (nodeRefs.current[idx] = el)}>
              <mesh>
                <octahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={0.9}
                  roughness={0.2}
                  metalness={0.7}
                />
              </mesh>
              {!isMobile && (
                <Html distanceFactor={8} center pointerEvents="none">
                  <span className="select-none whitespace-nowrap rounded border border-white/15 bg-obsidian/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-200 backdrop-blur-md">
                    {node.label}
                  </span>
                </Html>
              )}
            </group>
          ))}
        </group>
      </Float>
    </>
  );
}

export default function HeroScene({ enabled = true, reducedMotion = false, isMobile = false }) {
  return (
    <Scene
      enabled={enabled}
      fallbackVariant="hero"
      camera={{ position: [0, 0, isMobile ? 7.4 : 6.6], fov: 44 }}
      className="h-full w-full"
    >
      <HeroCore reducedMotion={reducedMotion} isMobile={isMobile} />
    </Scene>
  );
}
