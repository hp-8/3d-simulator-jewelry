import { Suspense, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useLoader } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { RGBELoader } from 'three-stdlib';
import GemModel from '../components/GemModel';
import { stone, FieldKey } from '../stones/padparadscha';
import '../styles/StoneStory.css';

function Scene({ focus, colour, heated }: { focus: FieldKey | null; colour: string; heated: boolean }) {
  const texture = useLoader(RGBELoader, '/env.hdr');
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return (
    <>
      <ambientLight intensity={0.4} />
      <Environment map={texture} />
      <GemModel focus={focus} colour={colour} heated={heated} />
      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  );
}

const fmt = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

export default function StoneStory({ onBack }: { onBack: () => void }) {
  const [focus, setFocus] = useState<FieldKey | null>(null);
  const [mix, setMix] = useState(50); // 0 pink, 100 orange
  const [heated, setHeated] = useState(false);

  const colour = useMemo(
    () => '#' + new THREE.Color(stone.hue.pink).lerp(new THREE.Color(stone.hue.orange), mix / 100).getHexString(),
    [mix]
  );
  const inBand = mix >= 30 && mix <= 70;
  const active = stone.fields.find((f) => f.key === focus);
  const carats = parseFloat(stone.fields[0].value);
  const total = stone.price.examplePerCarat * carats;

  return (
    <main className="story">
      <header className="story-top">
        <button className="story-back" onClick={onBack}>← Back</button>
        <span className="story-tag">Sample stone · illustrative data</span>
      </header>

      <section className="story-hero">
        <div className="story-stage">
          <Canvas camera={{ position: [0, 1.2, 3.6], fov: 35 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
              <Scene focus={focus} colour={colour} heated={heated} />
            </Suspense>
          </Canvas>
          <p className="story-caption">
            A rendering to explain the report, not a photo of a stone. Real stones ship with macro video.
          </p>
        </div>

        <div className="story-report">
          <h1>{stone.name}</h1>
          <p className="story-sub">{stone.reportTitle} · {stone.reportNumber}</p>
          <p className="story-disclaimer">{stone.reportNote}</p>

          <ol className="report-fields">
            {stone.fields.map((f) => (
              <li key={f.key}>
                <button
                  className={`report-row ${focus === f.key ? 'is-active' : ''}`}
                  onClick={() => setFocus(focus === f.key ? null : f.key)}
                  aria-expanded={focus === f.key}
                >
                  <span className="report-label">{f.label}</span>
                  <span className="report-value">{f.value}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="explain" aria-live="polite">
            {active ? (
              <>
                <h2>{active.label}</h2>
                <p>{active.plain}</p>
                <p className="explain-why"><strong>Why it matters to the price.</strong> {active.why}</p>

                {active.key === 'colour' && (
                  <div className="tool">
                    <label htmlFor="hue">Move the colour and watch the name change</label>
                    <input id="hue" type="range" min={0} max={100} value={mix} onChange={(e) => setMix(+e.target.value)} />
                    <div className="hue-scale"><span>Pink sapphire</span><span>Padparadscha</span><span>Orange sapphire</span></div>
                    <p className={`verdict ${inBand ? 'ok' : ''}`}>
                      {inBand ? 'Inside the padparadscha band.' : mix < 30 ? 'Too pink. This would be sold as pink sapphire.' : 'Too orange. This would be sold as orange sapphire.'}
                    </p>
                  </div>
                )}
                {active.key === 'treatment' && (
                  <div className="tool">
                    <div className="toggle" role="group" aria-label="Treatment">
                      <button className={!heated ? 'on' : ''} onClick={() => setHeated(false)}>Unheated</button>
                      <button className={heated ? 'on' : ''} onClick={() => setHeated(true)}>Heated</button>
                    </div>
                    <p className="tool-note">
                      Fine needles called silk survive in unheated stones. Heating dissolves most of them, which is one way labs tell the difference.
                    </p>
                  </div>
                )}
                {active.key === 'weight' && (
                  <p className="tool-note">The gold outline shows a typical 1 ct oval for comparison.</p>
                )}
              </>
            ) : (
              <p className="explain-empty">Tap any line of the report to see what it means and what you are paying for.</p>
            )}
          </div>
        </div>
      </section>

      <section className="story-band">
        <h2>Where the money goes</h2>
        <p className="example-flag">Example prices for illustration only. Not an offer or a valuation.</p>
        <p className="price-total">
          Example: {fmt(stone.price.examplePerCarat)} per carat × {carats} ct = <strong>{fmt(total)}</strong>
        </p>
        <div className="price-bar" aria-hidden="true">
          {stone.price.drivers.map((d, i) => (
            <span key={d.label} style={{ flexGrow: d.share }} className={`seg seg-${i}`} />
          ))}
        </div>
        <ul className="price-list">
          {stone.price.drivers.map((d, i) => (
            <li key={d.label}>
              <span className={`dot seg-${i}`} aria-hidden="true" />
              <span className="pl-label">{d.label}</span>
              <span className="pl-amt">{fmt((total * d.share) / 100)} <em>({d.share}%)</em></span>
              <span className="pl-note">{d.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="story-band">
        <h2>The story of this stone</h2>
        <ol className="timeline">
          {stone.story.map((s) => (
            <li key={s.stage}>
              <span className="tl-stage">{s.stage}</span>
              <span className="tl-place">{s.place}</span>
              <span className="tl-detail">{s.detail}</span>
              <span className={`tl-proof ${s.documented ? 'yes' : ''}`}>
                {s.documented ? 'Documented' : 'Seller\u2019s account, not independently documented'}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
