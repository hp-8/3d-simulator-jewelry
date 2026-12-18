import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { FieldTool, GemShape, TreatmentDemo } from '../stones/types';

interface GemProps {
  shape: GemShape;
  aspect: number;
  colour: string;
  tool: FieldTool | null;
  treatment?: TreatmentDemo;
  showTreated: boolean;
  refCaratScale?: number;
}

const BRILLIANT = [[0, -0.95], [0.55, -0.45], [1, 0], [1, 0.05], [0.82, 0.3], [0.58, 0.42], [0, 0.42]];
const STEP = [[0, -0.7], [0.45, -0.55], [0.8, -0.3], [1, 0], [1, 0.05], [0.88, 0.22], [0.74, 0.36], [0, 0.36]];

// Faceted body built from a lathe profile with few segments, so flat shading reads as facets.
function useGemGeometry(shape: GemShape, aspect: number) {
  return useMemo(() => {
    const step = shape === 'emerald';
    const segments = shape === 'emerald' || shape === 'cushion' ? 8 : 16;
    const profile = (step ? STEP : BRILLIANT).map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(profile, segments, Math.PI / segments).toNonIndexed();
    if (shape !== 'round') g.scale(1, 1, 1 / aspect);
    g.computeVertexNormals();
    return g;
  }, [shape, aspect]);
}

function useSeeded(n: number) {
  return useMemo(() => {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: n }, () => [rnd(), rnd(), rnd(), rnd()]);
  }, [n]);
}

// Sapphire "silk": fine needles in three directions. Heating dissolves most of them.
function Silk({ count }: { count: number }) {
  const r = useSeeded(60);
  return (
    <group>
      {r.slice(0, count).map(([a, b, c], i) => (
        <mesh key={i} renderOrder={2} position={[(a - 0.5) * 1.1, (b - 0.6) * 0.6, (c - 0.5) * 0.7]} rotation={[0, (i % 3) * (Math.PI / 3), Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 4]} />
          <meshBasicMaterial color="#fff6ea" transparent opacity={0.9} depthTest={false} />
        </mesh>
      ))}
    </group>
  );
}

// Emerald fissures: thin cracks. A filler makes them far less visible.
function Fissures({ filled }: { filled: boolean }) {
  const r = useSeeded(9);
  return (
    <group>
      {r.map(([a, b, c, d], i) => (
        <mesh key={i} renderOrder={2} position={[(a - 0.5) * 1.0, (b - 0.6) * 0.5, (c - 0.5) * 0.5]} rotation={[d * 3, a * 3, b * 3]}>
          <planeGeometry args={[0.35 + d * 0.3, 0.12 + c * 0.15]} />
          <meshBasicMaterial color="#f4f8f0" transparent opacity={filled ? 0.12 : 0.75} side={THREE.DoubleSide} depthTest={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function GemModel({ shape, aspect, colour, tool, treatment, showTreated, refCaratScale }: GemProps) {
  const geo = useGemGeometry(shape, aspect);
  const spin = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (!spin.current) return;
    spin.current.rotation.y += dt * (tool === 'facets' ? 0.15 : 0.35);
    const s = THREE.MathUtils.lerp(spin.current.scale.x, tool === 'size' ? 1.1 : 1, dt * 3);
    spin.current.scale.setScalar(s);
  });

  const lookInside = tool === 'treatment' || tool === 'inclusions';
  const tableY = shape === 'emerald' ? 0.37 : 0.43;

  return (
    <group rotation={[0.45, 0, 0]}>
      <group ref={spin}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial
            color={colour}
            flatShading
            transmission={0.85}
            thickness={1.2}
            ior={shape === 'emerald' ? 1.58 : 1.77}
            roughness={0.02}
            clearcoat={1}
            attenuationColor={colour}
            attenuationDistance={0.9}
            envMapIntensity={1.6}
            transparent={lookInside}
            opacity={lookInside ? 0.55 : 1}
          />
        </mesh>
        {tool === 'facets' && (
          <mesh geometry={geo} scale={1.002}>
            <meshBasicMaterial color="#f3e3b5" wireframe transparent opacity={0.35} />
          </mesh>
        )}
        {lookInside && treatment?.kind === 'silk' && <Silk count={showTreated ? 6 : 60} />}
        {lookInside && treatment?.kind === 'fissures' && <Fissures filled={showTreated} />}
      </group>
      {tool === 'size' && refCaratScale && (
        // Outline of a typical 1 ct stone of the same shape, for comparison
        <mesh position={[0, tableY, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[refCaratScale, refCaratScale / aspect, 1]}>
          <ringGeometry args={[0.98, 1.0, shape === 'emerald' ? 8 : 64, 1, Math.PI / 8]} />
          <meshBasicMaterial color="#f3e3b5" side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}
