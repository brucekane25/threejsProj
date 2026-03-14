"use client";

export default function Stars() {
  const stars = Array.from({ length: 200 });

  return (
    <>
      {stars.map((_, i) => {
        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 100;

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial color="white" />
          </mesh>
        );
      })}
    </>
  );
}
