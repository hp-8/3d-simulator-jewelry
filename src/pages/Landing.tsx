import { useEffect, useState } from 'react';
import { stones } from '../stones';
import '../styles/StoneStory.css'; // shared faceted gem styles
import '../styles/Landing.css';

interface LandingProps {
  onEnter: () => void; // ring simulator
  onStone: () => void; // stone collection or a stone page
}

export default function Landing({ onEnter, onStone }: LandingProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const openStone = (id?: string) => {
    const p = new URLSearchParams({ view: 'stone' });
    if (id) p.set('id', id);
    window.history.replaceState(null, '', `?${p.toString()}`);
    onStone();
  };

  return (
    <main className={`landing ${mounted ? 'is-in' : ''}`}>
      <header className="landing-top">
        <span className="brand">AURUM</span>
        <button className="landing-link" onClick={() => openStone()}>Stones</button>
      </header>

      <section className="landing-hero">
        <p className="landing-eyebrow">Coloured gemstones · for jewellers</p>
        <h1>
          Every stone,<br />
          <span>explained.</span>
        </h1>
        <p className="lede">
          Sapphire, ruby, emerald and padparadscha with the lab report decoded, the price broken down and the
          journey traced.
        </p>
      </section>

      <ul className="landing-gems" aria-label="Stones">
        {stones.map((s) => (
          <li key={s.id}>
            <button className={`landing-gem shape-${s.visual.shape}`} style={{ ['--gem' as string]: s.visual.colour }} onClick={() => openStone(s.id)}>
              <span className="card-gem" aria-hidden="true"><span /></span>
              <span className="landing-gem-name">{s.name.replace(' sapphire', '')}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="landing-actions">
        <button className="cta" onClick={() => openStone()}>
          Explore the stones <span aria-hidden="true">→</span>
        </button>
        <button className="cta-quiet" onClick={onEnter}>See one set in a ring</button>
      </div>
    </main>
  );
}
