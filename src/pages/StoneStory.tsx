import { Suspense, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useLoader } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { RGBELoader } from 'three-stdlib';
import GemModel from '../components/GemModel';
import PriceCalculator from '../components/PriceCalculator';
import { stones, getStone } from '../stones';
import type { Stone } from '../stones/types';
import '../styles/StoneStory.css';

function Scene(props: React.ComponentProps<typeof GemModel>) {
  const texture = useLoader(RGBELoader, '/env.hdr');
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return (
    <>
      <ambientLight intensity={0.4} />
      <Environment map={texture} />
      <GemModel {...props} />
      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  );
}

const money = (n: number, currency: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);

function StonePage({ stone }: { stone: Stone }) {
  const [open, setOpen] = useState<number | null>(null);
  const band = stone.visual.colourBand;
  const treat = stone.visual.treatment;
  const [mix, setMix] = useState(band?.start ?? 50);
  const [showTreated, setShowTreated] = useState(treat?.stoneIsTreated ?? false);

  const active = open === null ? null : stone.fields[open];
  const colour = useMemo(() => {
    if (!band || active?.tool !== 'colourBand') return stone.visual.colour;
    return '#' + new THREE.Color(band.from).lerp(new THREE.Color(band.to), mix / 100).getHexString();
  }, [band, active, mix, stone.visual.colour]);
  const range = band?.ranges.find((r) => mix <= r.upTo) ?? band?.ranges[band.ranges.length - 1];
  const total = stone.price ? stone.price.perCarat * stone.carats : 0;

  return (
    <>
      <section className="story-hero">
        <div className="story-stage">
          <Canvas camera={{ position: [0, 1.2, 3.6], fov: 35 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
              <Scene
                shape={stone.visual.shape}
                aspect={stone.visual.aspect}
                colour={colour}
                tool={active?.tool ?? null}
                treatment={treat}
                showTreated={showTreated}
                refCaratScale={stone.visual.refCaratScale}
              />
            </Suspense>
          </Canvas>
          <p className="story-caption">
            A rendering to explain the report, not a photo of a stone. Real stones ship with macro video.
          </p>
        </div>

        <div className="story-report">
          <h1>{stone.name}</h1>
          <p className="story-sub">{stone.report.title} · {stone.report.number}</p>
          <p className="story-disclaimer">{stone.report.note}</p>
          {stone.report.verifyUrl && (
            <a className="story-verify" href={stone.report.verifyUrl} target="_blank" rel="noreferrer">
              Verify this report with the lab ↗
            </a>
          )}

          <ol className="report-fields">
            {stone.fields.map((f, i) => (
              <li key={f.label}>
                <button
                  className={`report-row ${open === i ? 'is-active' : ''}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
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

                {active.tool === 'colourBand' && band && range && (
                  <div className="tool">
                    <label htmlFor="hue">{band.prompt}</label>
                    <input
                      id="hue"
                      type="range"
                      min={0}
                      max={100}
                      value={mix}
                      onChange={(e) => setMix(+e.target.value)}
                      style={{ background: `linear-gradient(90deg, ${band.from}, ${band.to})` }}
                    />
                    <div className="hue-scale">{band.ranges.map((r) => <span key={r.label}>{r.label}</span>)}</div>
                    <p className={`verdict ${range.isThisStone ? 'ok' : ''}`}>{range.verdict}</p>
                  </div>
                )}
                {active.tool === 'treatment' && treat && (
                  <div className="tool">
                    <div className="toggle" role="group" aria-label="Treatment">
                      <button className={!showTreated ? 'on' : ''} onClick={() => setShowTreated(false)}>{treat.untreatedLabel}</button>
                      <button className={showTreated ? 'on' : ''} onClick={() => setShowTreated(true)}>{treat.treatedLabel}</button>
                    </div>
                    <p className="tool-note">{treat.note}</p>
                    <p className="tool-note">
                      This stone: <strong>{treat.stoneIsTreated ? treat.treatedLabel : treat.untreatedLabel}</strong>.
                    </p>
                  </div>
                )}
                {active.tool === 'size' && stone.visual.refCaratScale && (
                  <p className="tool-note">The gold outline shows a typical 1 ct stone of the same shape for comparison.</p>
                )}
              </>
            ) : (
              <p className="explain-empty">Tap any line of the report to see what it means and what you are paying for.</p>
            )}
          </div>
        </div>
      </section>

      {stone.price && (
        <section className="story-band">
          <h2>Where the money goes</h2>
          {stone.price.isExample && (
            <p className="example-flag">Example prices for illustration only. Not an offer or a valuation. Prices are not final and can vary with the individual stone, market conditions and exchange rates. Contact us for a confirmed quote.</p>
          )}
          <p className="price-total">
            {stone.price.isExample ? 'Example: ' : ''}
            {money(stone.price.perCarat, stone.price.currency)} per carat × {stone.carats} ct ={' '}
            <strong>{money(total, stone.price.currency)}</strong>
          </p>
          <div className="price-bar" aria-hidden="true">
            {stone.price.drivers.map((d, i) => (
              <span key={d.label} style={{ flexGrow: d.share }} className={`seg seg-${i % 5}`} />
            ))}
          </div>
          <ul className="price-list">
            {stone.price.drivers.map((d, i) => (
              <li key={d.label}>
                <span className={`dot seg-${i % 5}`} aria-hidden="true" />
                <span className="pl-label">{d.label}</span>
                <span className="pl-amt">{money((total * d.share) / 100, stone.price!.currency)} <em>({d.share}%)</em></span>
                <span className="pl-note">{d.note}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {stone.calc && (
        <div className="story-band story-band-wide">
          <PriceCalculator preset={{ ...stone.calc, carats: stone.carats, perCarat: stone.price?.perCarat }} />
        </div>
      )}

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
    </>
  );
}

const fieldValue = (s: Stone, re: RegExp) => s.fields.find((f) => re.test(f.label))?.value ?? '';

function Collection({ onPick }: { onPick: (id: string) => void }) {
  const anySample = stones.some((s) => s.isSample);
  return (
    <section className="collection">
      <div className="collection-head">
        <p className="eyebrow">The collection · {String(stones.length).padStart(2, '0')} stones</p>
        <h1>Read the stone, <em>not just the price.</em></h1>
        <p className="collection-lede">
          Every stone comes with its report explained line by line, the story of where it has been, and a calculator
          that shows what each detail is worth.
        </p>
        {anySample && <p className="collection-note">Showing sample stones with illustrative data.</p>}
      </div>

      <ol className="collection-grid">
        {stones.map((s, i) => (
          <li key={s.id}>
            <button className={`stone-card shape-${s.visual.shape}`} onClick={() => onPick(s.id)} style={{ ['--gem' as string]: s.visual.colour }}>
              <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="card-gem" aria-hidden="true"><span /></span>
              <span className="card-body">
                <span className="card-name">{s.name}</span>
                <span className="card-specs">
                  <span>{s.carats.toFixed(2)} ct</span>
                  <span>{fieldValue(s, /origin/i)}</span>
                  <span>{fieldValue(s, /treatment/i)}</span>
                </span>
              </span>
              <span className="card-cta">Read the report <span aria-hidden="true">→</span></span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function StoneStory({ onBack }: { onBack: () => void }) {
  const [id, setId] = useState(() => new URLSearchParams(window.location.search).get('id'));
  const stone = getStone(id);

  // Keep the URL shareable: ?view=stone&id=...
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    p.set('view', 'stone');
    if (stone) p.set('id', stone.id);
    else p.delete('id');
    window.history.replaceState(null, '', `?${p.toString()}`);
    window.scrollTo(0, 0);
  }, [stone]);

  return (
    <main className="story">
      <header className="story-top">
        <button className="story-back" onClick={stone ? () => setId(null) : onBack}>
          ← {stone ? 'All stones' : 'Back'}
        </button>
        {stone?.isSample && <span className="story-tag">Sample stone · illustrative data</span>}
      </header>
      {stone ? <StonePage key={stone.id} stone={stone} /> : <Collection onPick={setId} />}
    </main>
  );
}
