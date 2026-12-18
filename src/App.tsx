import React, { Suspense, useState } from 'react';
import Landing from './pages/Landing';
import Simulator3D from './pages/Simulator3D';
import StoneStory from './pages/StoneStory';
import './App.css';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'configurator' | 'stone'>(
    () => (new URLSearchParams(window.location.search).get('view') === 'stone' ? 'stone' : 'landing')
  );

  return (
    <div className="app">
      {view === 'landing' ? (
        <Landing onEnter={() => setView('configurator')} onStone={() => setView('stone')} />
      ) : view === 'stone' ? (
        <Suspense fallback={<div className="app-loading">Loading the stone…</div>}>
          <StoneStory
            onBack={() => {
              window.history.replaceState(null, '', window.location.pathname);
              setView('landing');
            }}
          />
        </Suspense>
      ) : (
        <Suspense fallback={<div className="app-loading">Loading the configurator…</div>}>
          <Simulator3D
            onBack={() => setView('landing')}
            onStone={(id) => {
              window.history.replaceState(null, '', `?view=stone&id=${id}`);
              setView('stone');
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;
