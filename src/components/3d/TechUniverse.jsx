import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line } from '@react-three/drei';
import { Scene } from './Scene';
import { ParticleSystem } from './ParticleSystem';

function Constellation({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onHoverTech,
  reducedMotion,
  isMobile,
}) {
  const groupRef = useRef();

  const positioned = useMemo(() => {
    return categories.map((cat, idx) => {
      const baseAngle = (idx / categories.length) * Math.PI * 2;
      const radius = (isMobile ? 0.72 : 1) * cat.orbitRadius * 0.78;
      const x = Math.cos(baseAngle) * radius;
      const z = Math.sin(baseAngle) * radius;
      const y = cat.yOffset * 0.85;
      return { ...cat, position: [x, y, z] };
    });
  }, [categories, isMobile]);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.045;
  });

  return (
    <>
      <ParticleSystem count={isMobile ? 60 : 120} radius={7} color="#a78bfa" reducedMotion={reducedMotion} />
      <group ref={groupRef}>
        {/* Central ENGINEERING sphere */}
        <mesh>
          <sphereGeometry args={[0.72, 24, 24]} />
          <meshStandardMaterial
            color="#0b1120"
            emissive="#22d3ee"
            emissiveIntensity={0.45}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.88, 16, 16]} />
          <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.28} />
        </mesh>
        <Html center distanceFactor={9} pointerEvents="none">
          <div className="select-none rounded-full border border-cyan/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-cyan backdrop-blur-md">
            ENGINEERING
          </div>
        </Html>

        {/* Orbiting category nodes */}
        {positioned.map((cat) => {
          const isSelected = cat.id === selectedCategoryId;
          return (
            <group key={cat.id}>
              <Line
                points={[[0, 0, 0], cat.position]}
                color={isSelected ? cat.color : '#475569'}
                transparent
                opacity={isSelected ? 0.8 : 0.28}
                lineWidth={isSelected ? 1.8 : 1}
              />

              <group position={cat.position}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCategory(cat.id);
                  }}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = 'pointer';
                    onHoverTech({ name: cat.name, summary: cat.description, color: cat.color });
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = 'auto';
                    onHoverTech(null);
                  }}
                >
                  <sphereGeometry args={[isSelected ? 0.34 : 0.24, 20, 20]} />
                  <meshStandardMaterial
                    color={cat.color}
                    emissive={cat.color}
                    emissiveIntensity={isSelected ? 1.1 : 0.55}
                    roughness={0.25}
                    metalness={0.6}
                  />
                </mesh>

                <Html center position={[0, isSelected ? 0.58 : 0.46, 0]} distanceFactor={9} pointerEvents="none">
                  <span
                    className={`select-none whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] backdrop-blur-md transition ${
                      isSelected
                        ? 'border-cyan/60 bg-obsidian/95 text-bright'
                        : 'border-white/15 bg-obsidian/75 text-slate-300'
                    }`}
                  >
                    {cat.shortName}
                  </span>
                </Html>
              </group>
            </group>
          );
        })}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI * 0.72}
        minPolarAngle={Math.PI * 0.28}
      />
    </>
  );
}

export default function TechUniverse({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onHoverTech,
  enabled = true,
  reducedMotion = false,
  isMobile = false,
}) {
  return (
    <Scene
      enabled={enabled}
      fallbackVariant="universe"
      camera={{ position: [0, 3.2, isMobile ? 9.8 : 8.4], fov: 44 }}
      className="h-full w-full"
    >
      <Constellation
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={onSelectCategory}
        onHoverTech={onHoverTech}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />
    </Scene>
  );
}
