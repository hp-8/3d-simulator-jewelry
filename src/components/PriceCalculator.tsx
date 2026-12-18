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

const times = (m: number) => `×${m < 1 ? m.toFixed(2) : m.toFixed(1)}`;

export default function PriceCalculator() {
  const [variety, setVariety] = useState(varieties[0]);
  const [ct, setCt] = useState(1.5);
  const [quality, setQuality] = useState(qualities[1]);
  const [treatment, setTreatment] = useState(variety.treatments[0]);
  const [origin, setOrigin] = useState(variety.origins[0]);
  const [hasReport, setHasReport] = useState(true);

  const pickVariety = (id: string) => {
    const v = varieties.find((x) => x.id === id)!;
    setVariety(v);
    setTreatment(v.treatments[0]);
    setOrigin(v.origins[0]);
  };

  const est = useMemo(() => estimate(variety, ct, quality, treatment, origin, hasReport), [variety, ct, quality, treatment, origin, hasReport]);

  const factors = [
    { label: `Size (${ct.toFixed(2)} ct)`, mult: sizeFactor(ct) },
    { label: `${quality.label} quality`, mult: quality.mult },
    { label: treatment.label, mult: treatment.mult },
    { label: `${origin.label} origin`, mult: origin.mult },
    { label: hasReport ? 'Lab report included' : 'No lab report', mult: hasReport ? 1 : NO_REPORT_FACTOR },
  ];

  return (
    <section className="calc" id="calculator" aria-labelledby="calc-title">
      <h2 id="calc-title">What would a stone like this cost?</h2>
      <p className="example-flag">Example estimates for learning only. Not an offer, a quote or a valuation. Prices are not final and can vary with the individual stone, market conditions and exchange rates. Contact us for a confirmed quote.</p>

      <div className="calc-grid">
        <div className="calc-inputs">
          <fieldset className="calc-field">
            <legend>Stone</legend>
            <div className="calc-pills">
              {varieties.map((v) => (
                <button key={v.id} type="button" className={v === variety ? 'on' : ''} aria-pressed={v === variety} onClick={() => pickVariety(v.id)}>
                  <span className="calc-dot" style={{ background: v.colour }} aria-hidden="true" />
                  {v.name}
                </button>
              ))}
            </div>
          </fieldset>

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
            <li><span>Starting point: good {variety.name.toLowerCase()}, 1 ct</span><span>{usd(variety.base)}/ct</span></li>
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
