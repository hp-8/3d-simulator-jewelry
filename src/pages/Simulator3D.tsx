import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import * as THREE from 'three';
import { Canvas, useLoader } from '@react-three/fiber';
import { AccumulativeShadows, RandomizedLight, Environment, PresentationControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { RGBELoader } from 'three-stdlib';
import '../styles/Simulator3D.css';
import RingModel from '../components/ringModel';
import { RING_STYLES } from '../ringStyles';
import {
  setRingColor,
  setDiamondColor,
  setRingStyle,
} from '../redux/reducers/configurationReducer';
import { RootState } from '../redux/store';
import { stones } from '../stones';

const METALS = [
  { name: 'Gold', hex: '#FFD700' },
  { name: 'Rose Gold', hex: '#ECC5C0' },
  { name: 'Silver', hex: '#C0C0C0' },
];

// The ring stones are the stones from the collection, so each links to its report.
const GEMSTONES = stones.map((st) => ({ id: st.id, name: st.name.replace(' sapphire', ''), hex: st.visual.colour }));

interface SimulatorProps {
  onBack?: () => void;
  onStone?: (id: string) => void;
}

// Phones are the main device: pull the camera back and lift the ring above the bottom panel.
const isPhone = () => typeof window !== 'undefined' && window.innerWidth < 760;

function Simulator3D({ onBack, onStone }: SimulatorProps) {
  const phone = isPhone();
  const currentConfig = useSelector((state: RootState) => state.configurations.currentConfig);
  const dispatch = useDispatch();

  const [status, setStatus] = useState<string | null>(null);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flash = useCallback((message: string) => {
    setStatus(message);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(null), 2000);
  }, []);

  useEffect(() => () => {
    if (statusTimer.current) clearTimeout(statusTimer.current);
  }, []);

  const activeStone = GEMSTONES.find((g) => g.hex.toLowerCase() === currentConfig.diamondColor.toLowerCase());

  const texture = useLoader(RGBELoader, '/env.hdr');
  texture.mapping = THREE.EquirectangularReflectionMapping;

  const handleShare = async () => {
    const params = new URLSearchParams({
      metal: currentConfig.ringColor.replace('#', ''),
      stone: currentConfig.diamondColor.replace('#', ''),
      style: currentConfig.ringStyle,
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      flash('Link copied');
    } catch {
      flash('Copy the link from the address bar');
      window.history.replaceState(null, '', url);
    }
  };

  return (
    <div className="simulator">
      <Canvas className="sim-canvas" shadows camera={{ position: [0, 0, phone ? 14 : 15], fov: 55, near: 1, far: 40 }}>
        <color attach="background" args={['#0b0b0f']} />
        <ambientLight intensity={0.6} />
        <Environment map={texture} />
        <PresentationControls
          global
          config={{ mass: 1, tension: 250, friction: 20 }}
          snap={phone}
          zoom={1.25}
          rotation={[0.5, 0.5, 0]}
          polar={phone ? [-0.35, 0.35] : [-Infinity, Infinity]}
          azimuth={[-Infinity, Infinity]}>
          <group position={[0, phone ? -4 : -3, 0]}>
            <RingModel
              style={currentConfig.ringStyle}
              map={texture}
              ringColor={currentConfig.ringColor}
              diamondColor={currentConfig.diamondColor}
            />
            <AccumulativeShadows temporal frames={100} alphaTest={0.95} opacity={1} scale={20}>
              <RandomizedLight amount={8} radius={10} ambient={0.5} position={[0, 10, -2.5]} bias={0.001} size={3} />
            </AccumulativeShadows>
          </group>
        </PresentationControls>
        <EffectComposer>
          <Bloom luminanceThreshold={1} intensity={0.85} levels={9} mipmapBlur />
        </EffectComposer>
      </Canvas>

      {/* top bar */}
      <header className="sim-bar">
        {onBack ? (
          <button className="ghost-btn" onClick={onBack}><span aria-hidden="true">←</span> Back</button>
        ) : <span />}
        <button className="ghost-btn" onClick={handleShare}>Share</button>
      </header>

      {/* controls: a bottom sheet on phones, a side panel on wide screens */}
      <aside className="sim-panel" aria-label="Design your ring">
        <div className="sim-row">
          <span className="sim-row-label">Stone</span>
          <div className="sim-scroll">
            {GEMSTONES.map((g) => (
              <button
                key={g.id}
                className={`stone-pill ${g === activeStone ? 'on' : ''}`}
                aria-pressed={g === activeStone}
                onClick={() => dispatch(setDiamondColor(g.hex))}>
                <span className="pill-dot" style={{ background: g.hex }} aria-hidden="true" />
                {g.name}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-row">
          <span className="sim-row-label">Metal</span>
          <div className="sim-scroll">
            {METALS.map((m) => (
              <button
                key={m.hex}
                className={`stone-pill ${currentConfig.ringColor === m.hex ? 'on' : ''}`}
                aria-pressed={currentConfig.ringColor === m.hex}
                onClick={() => dispatch(setRingColor(m.hex))}>
                <span className="pill-dot" style={{ background: m.hex }} aria-hidden="true" />
                {m.name}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-row">
          <span className="sim-row-label">Setting</span>
          <div className="sim-scroll">
            {RING_STYLES.map((st) => (
              <button
                key={st.id}
                className={`stone-pill ${currentConfig.ringStyle === st.id ? 'on' : ''}`}
                aria-pressed={currentConfig.ringStyle === st.id}
                onClick={() => dispatch(setRingStyle(st.id))}>
                {st.name}
              </button>
            ))}
          </div>
        </div>

        {activeStone && onStone && (
          <button className="sim-report" onClick={() => onStone(activeStone.id)}>
            Read the {activeStone.name.toLowerCase()} report <span aria-hidden="true">→</span>
          </button>
        )}
      </aside>

      {status && <div className="status-toast" role="status">{status}</div>}
    </div>
  );
}

export default Simulator3D;
