import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { FieldKey } from '../stones/padparadscha';

interface GemProps {
  focus: FieldKey | null;
  colour: string;
  heated: boolean;
}

// Faceted oval built from a lathe profile with few segments, so flat shading reads as facets.
function useGemGeometry() {
  return useMemo(() => {
    const profile = [
      new THREE.Vector2(0, -0.95), // culet
      new THREE.Vector2(0.55, -0.45),
      new THREE.Vector2(1.0, 0.0), // girdle
      new THREE.Vector2(1.0, 0.05),
      new THREE.Vector2(0.82, 0.3),
      new THREE.Vector2(0.58, 0.42), // table edge
      new THREE.Vector2(0, 0.42),
    ];
    const g = new THREE.LatheGeometry(profile, 16).toNonIndexed();
    g.scale(1, 1, 0.8); // oval
    g.computeVertexNormals();
    return g;
  }, []);
}

// "Silk": fine rutile needles. Heating dissolves them, so heated stones show fewer.
function Silk({ count }: { count: number }) {
  const needles = useMemo(() => {
    const out: { p: [number, number, number]; r: number }[] = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 60; i++) {
      out.push({ p: [(rnd() - 0.5) * 1.1, (rnd() - 0.6) * 0.6, (rnd() - 0.5) * 0.9], r: [0, Math.PI / 3, (2 * Math.PI) / 3][i % 3] });
    }
    return out;
  }, []);
  return (
    <group>
      {needles.slice(0, count).map((n, i) => (
        <mesh key={i} position={n.p} rotation={[0, n.r, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 4]} />
          <meshBasicMaterial color="#fff6ea" transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

export default function GemModel({ focus, colour, heated }: GemProps) {
  const geo = useGemGeometry();
  const spin = useRef<THREE.Group>(null);
  const target = useRef(1);

  useFrame((_, dt) => {
    if (!spin.current) return;
    spin.current.rotation.y += dt * (focus === 'cut' ? 0.15 : 0.35);
    // Weight focus: pulse to show size against the 1 ct reference
    target.current = focus === 'weight' ? 1.1 : 1;
    const s = THREE.MathUtils.lerp(spin.current.scale.x, target.current, dt * 3);
    spin.current.scale.setScalar(s);
  });

  const showSilk = focus === 'treatment' || focus === 'origin';
  const showWire = focus === 'cut' || focus === 'measurements';

  return (
    <group rotation={[0.45, 0, 0]}>
      <group ref={spin}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial
            color={colour}
            flatShading
            transmission={0.85}
            thickness={1.2}
            ior={1.77}
            roughness={0.02}
            clearcoat={1}
            attenuationColor={colour}
            attenuationDistance={0.9}
            envMapIntensity={1.6}
            transparent={showSilk}
            opacity={showSilk ? 0.55 : 1}
          />
        </mesh>
        {showWire && (
          <mesh geometry={geo} scale={1.002}>
            <meshBasicMaterial color="#f3e3b5" wireframe transparent opacity={0.35} />
          </mesh>
        )}
        {showSilk && <Silk count={heated ? 6 : 60} />}
      </group>
      {focus === 'weight' && (
        // 1 ct reference outline (about 6.5 mm oval vs this 8.6 mm stone)
        <mesh position={[0, 0.43, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.76, 0.6, 1]}>
          <ringGeometry args={[0.98, 1.0, 64]} />
          <meshBasicMaterial color="#f3e3b5" side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}
