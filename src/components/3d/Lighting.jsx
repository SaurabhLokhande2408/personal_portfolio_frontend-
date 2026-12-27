export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#cbd5e1" />
      <directionalLight position={[6, 6, 5]} intensity={1.15} color="#93c5fd" />
      <pointLight position={[-5, -3, 3]} intensity={1.4} distance={18} color="#8b5cf6" />
      <pointLight position={[4, 2, -2]} intensity={1.2} distance={16} color="#22d3ee" />
    </>
  );
}
