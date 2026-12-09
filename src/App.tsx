import { useMemo, useState } from 'react';
import { VillageCanvas } from './VillageCanvas';
import { WorkOrderPanel } from './WorkOrderPanel';
import { completionCopy, workOrders, type PartId } from './workstreams';

export default function App() {
  const [deployed, setDeployed] = useState<PartId[]>(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo')) {
      return workOrders.map((order) => order.id);
    }
    return [];
  });
  const [celebrating, setCelebrating] = useState(false);

  const complete = deployed.length === workOrders.length;
  const progress = Math.round((deployed.length / workOrders.length) * 100);

  const status = useMemo(() => {
    if (complete) return completionCopy;
    if (deployed.length === 0) return 'Dispatch each specialist Droid to assemble the village piece by piece.';
    return `${workOrders.length - deployed.length} workstream output${workOrders.length - deployed.length === 1 ? '' : 's'} still in review.`;
  }, [complete, deployed.length]);

  const deploy = (id: PartId) => {
    setDeployed((current) => {
      if (current.includes(id)) return current;
      const next = [...current, id];
      if (next.length === workOrders.length) {
        setCelebrating(true);
        window.setTimeout(() => setCelebrating(false), 2400);
      }
      return next;
    });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="kicker">Factory Guildmas · Stop O</p>
          <h1>Gingerbread Ops</h1>
          <p className="lede">A tiny operations console where specialist Droids assemble a gingerbread village in parallel workstreams.</p>
        </div>
        <div className="progress-card" aria-label={`${progress}% complete`}>
          <span>{progress}%</span>
          <small>village merged</small>
          <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
        </div>
      </header>

      <main className="operations-grid">
        <WorkOrderPanel deployed={deployed} onDeploy={deploy} onReset={() => setDeployed([])} />
        <section className="scene-panel">
          <div className="scene-toolbar">
            <div>
              <span className={`status-dot ${complete ? 'done' : ''}`} />
              <strong>{complete ? 'Ready for the North Pole' : 'Build in progress'}</strong>
            </div>
            <p>{status}</p>
          </div>
          <VillageCanvas deployed={deployed} celebrating={celebrating} />
        </section>
      </main>
    </div>
  );
}
