import { useMemo, useState } from 'react';
import { varieties, qualities, estimate, sizeFactor, NO_REPORT_FACTOR, Option } from '../stones/pricing';

const usd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

function Choice({ name, options, value, onChange }: { name: string; options: Option[]; value: Option; onChange: (o: Option) => void }) {
  return (
    <fieldset className="calc-field">
      <legend>{name}</legend>
      <div className="calc-pills">
        {options.map((o) => (
          <button key={o.label} type="button" className={o === value ? 'on' : ''} aria-pressed={o === value} onClick={() => onChange(o)}>
            {o.label}
          </button>
        ))}
      </div>
      <p className="calc-hint">{value.note}</p>
    </fieldset>
  );
}

function Row({ name, options, value, onChange }: { name: string; options: Option[]; value: Option; onChange: (o: Option) => void }) {
  return (
    <div className="calc-row" role="group" aria-label={name}>
      <span className="calc-row-label">{name}</span>
      <div className="calc-pills">
        {options.map((o) => (
          <button key={o.label} type="button" title={o.note} className={o === value ? 'on' : ''} aria-pressed={o === value} onClick={() => onChange(o)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const times = (m: number) => `×${m < 1 ? m.toFixed(2) : m.toFixed(1)}`;

interface Preset { variety: string; treatment: string; origin: string; carats: number; perCarat?: number }

export default function PriceCalculator({ preset }: { preset?: Preset }) {
  const start = varieties.find((v) => v.id === preset?.variety) ?? varieties[0];
  const startT = start.treatments.find((t) => t.label === preset?.treatment) ?? start.treatments[0];
  const startO = start.origins.find((o) => o.label === preset?.origin) ?? start.origins[0];
  const [variety, setVariety] = useState(start);
  const [ct, setCt] = useState(preset?.carats ?? 1.5);
  const [quality, setQuality] = useState(qualities[1]);
  const [treatment, setTreatment] = useState(startT);
  const [origin, setOrigin] = useState(startO);
  const reset = () => { setCt(preset?.carats ?? 1.5); setQuality(qualities[1]); setTreatment(startT); setOrigin(startO); setHasReport(true); };
  const [hasReport, setHasReport] = useState(true);

  const pickVariety = (id: string) => {
    const v = varieties.find((x) => x.id === id)!;
    setVariety(v);
    setTreatment(v.treatments[0]);
    setOrigin(v.origins[0]);
  };

  // Inside a stone page, every change is measured against that stone, so the
  // calculator always agrees with the stone's own example price.
  const anchored = !!preset?.perCarat;
  const pc = preset?.carats ?? 1;
  const base = anchored ? preset!.perCarat! : variety.base;
  const rel = (now: number, was: number) => (anchored ? now / was : now);

  const factors = [
    { label: anchored ? `Size: ${ct.toFixed(2)} ct vs ${pc} ct` : `Size (${ct.toFixed(2)} ct)`, mult: rel(sizeFactor(ct), sizeFactor(pc)) },
    { label: `${quality.label} quality`, mult: quality.mult },
    { label: treatment.label, mult: rel(treatment.mult, startT.mult) },
    { label: `${origin.label} origin`, mult: rel(origin.mult, startO.mult) },
    { label: hasReport ? 'Lab report included' : 'No lab report', mult: hasReport ? 1 : NO_REPORT_FACTOR },
  ];
  const est = useMemo(() => {
    if (!anchored) return estimate(variety, ct, quality, treatment, origin, hasReport);
    const perCarat = factors.reduce((acc, f) => acc * f.mult, base);
    const total = perCarat * ct;
    return { perCarat, total, low: total * 0.8, high: total * 1.2 };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variety, ct, quality, treatment, origin, hasReport, anchored, base]);

  const changed = factors.filter((f) => Math.abs(f.mult - 1) > 0.001);

  // Compact layout used inside a stone page
  if (preset) {
    return (
      <section className="calc calc-compact" aria-labelledby="calc-title">
        <div className="calc-head">
          <h3 id="calc-title">What if it were different?</h3>
          {changed.length > 0 && <button type="button" className="calc-reset" onClick={reset}>Reset</button>}
        </div>
        <div className="calc-result" aria-live="polite">
          <span className="calc-swatch" style={{ background: variety.colour }} aria-hidden="true" />
          <p className="calc-range">{usd(est.low)} to {usd(est.high)}</p>
          <p className="calc-per">about {usd(est.perCarat)} per carat</p>
          {changed.length > 0 ? (
            <ul className="calc-factors">
              {changed.map((f) => (
                <li key={f.label} className={f.mult > 1 ? 'up' : 'down'}><span>{f.label}</span><span>{times(f.mult)}</span></li>
              ))}
            </ul>
          ) : (
            <p className="calc-hint">Change anything below to see what it does to the price.</p>
          )}
        </div>

        <div className="calc-row">
          <label htmlFor="ct">Weight</label>
          <div className="calc-ct">
            <input id="ct" type="range" min={0.5} max={8} step={0.05} value={ct} onChange={(e) => setCt(+e.target.value)} />
            <output htmlFor="ct">{ct.toFixed(2)} ct</output>
          </div>
        </div>
        <Row name="Quality" options={qualities} value={quality} onChange={setQuality} />
        <Row name="Treatment" options={variety.treatments} value={treatment} onChange={setTreatment} />
        <Row name="Origin" options={variety.origins} value={origin} onChange={setOrigin} />
        <div className="calc-row">
          <span className="calc-row-label">Lab report</span>
          <div className="calc-pills">
            <button type="button" className={hasReport ? 'on' : ''} aria-pressed={hasReport} onClick={() => setHasReport(true)}>With</button>
            <button type="button" className={!hasReport ? 'on' : ''} aria-pressed={!hasReport} onClick={() => setHasReport(false)}>Without</button>
          </div>
        </div>
        {treatment.mult < 0.5 && <p className="calc-warn">{treatment.note}</p>}
      </section>
    );
  }

  return (
    <section className="calc" id="calculator" aria-labelledby="calc-title">
      <h2 id="calc-title">{preset ? 'What if this stone were different?' : 'What would a stone like this cost?'}</h2>
      {preset && (
        <p className="calc-intro">
          The calculator starts from this stone. Change its size, treatment or origin and see how a similar {variety.name.toLowerCase()} would be priced.{' '}
          <button type="button" className="calc-reset" onClick={reset}>Reset to this stone</button>
        </p>
      )}
      <p className="example-flag">Example estimates for learning only. Not an offer, a quote or a valuation. Prices are not final and can vary with the individual stone, market conditions and exchange rates. Contact us for a confirmed quote.</p>

      <div className="calc-grid">
        <div className="calc-inputs">
          {!preset && <fieldset className="calc-field">
            <legend>Stone</legend>
            <div className="calc-pills">
              {varieties.map((v) => (
                <button key={v.id} type="button" className={v === variety ? 'on' : ''} aria-pressed={v === variety} onClick={() => pickVariety(v.id)}>
                  <span className="calc-dot" style={{ background: v.colour }} aria-hidden="true" />
                  {v.name}
                </button>
              ))}
            </div>
          </fieldset>}

          <div className="calc-field">
            <label htmlFor="ct">Weight: <strong>{ct.toFixed(2)} ct</strong></label>
            <input id="ct" type="range" min={0.5} max={8} step={0.05} value={ct} onChange={(e) => setCt(+e.target.value)} />
            <p className="calc-hint">Price per carat climbs with size. Drag past 1, 2 and 3 ct and watch the per carat figure.</p>
          </div>

          <Choice name="Colour and clarity" options={qualities} value={quality} onChange={setQuality} />
          <Choice name="Treatment" options={variety.treatments} value={treatment} onChange={setTreatment} />
          <Choice name="Origin" options={variety.origins} value={origin} onChange={setOrigin} />

          <fieldset className="calc-field">
            <legend>Lab report</legend>
            <div className="calc-pills">
              <button type="button" className={hasReport ? 'on' : ''} aria-pressed={hasReport} onClick={() => setHasReport(true)}>With report</button>
              <button type="button" className={!hasReport ? 'on' : ''} aria-pressed={!hasReport} onClick={() => setHasReport(false)}>Without</button>
            </div>
            <p className="calc-hint">Without an independent report, buyers usually assume the worst and discount the stone.</p>
          </fieldset>
        </div>

        <div className="calc-result" aria-live="polite">
          <span className="calc-swatch" style={{ background: variety.colour }} aria-hidden="true" />
          <p className="calc-label">Example range</p>
          <p className="calc-range">{usd(est.low)} to {usd(est.high)}</p>
          <p className="calc-per">about {usd(est.perCarat)} per carat</p>

          <p className="calc-label">What moved the price</p>
          <ul className="calc-factors">
            <li><span>{anchored ? 'Starting point: this stone' : `Starting point: good ${variety.name.toLowerCase()}, 1 ct`}</span><span>{usd(base)}/ct</span></li>
            {factors.map((f) => (
              <li key={f.label} className={f.mult > 1.001 ? 'up' : f.mult < 0.999 ? 'down' : ''}>
                <span>{f.label}</span>
                <span>{times(f.mult)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
