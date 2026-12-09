import { workOrders, type PartId } from './workstreams';

type WorkOrderPanelProps = {
  deployed: PartId[];
  onDeploy: (id: PartId) => void;
  onReset: () => void;
};

export function WorkOrderPanel({ deployed, onDeploy, onReset }: WorkOrderPanelProps) {
  return (
    <aside className="workstream-panel" aria-label="Workstream control panel">
      <div className="panel-heading">
        <p className="kicker">Workstream queue</p>
        <h2>Specialist Droids</h2>
      </div>

      <div className="orders">
        {workOrders.map((order, index) => {
          const isDone = deployed.includes(order.id);
          return (
            <article className={`order-card ${isDone ? 'done' : ''}`} key={order.id}>
              <div className="order-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="order-copy">
                <span>{order.agent}</span>
                <h3>{order.title}</h3>
                <p>{order.brief}</p>
                <small>Output: {order.output}</small>
              </div>
              <button type="button" disabled={isDone} onClick={() => onDeploy(order.id)}>
                {isDone ? 'Merged' : 'Dispatch'}
              </button>
            </article>
          );
        })}
      </div>

      <button type="button" className="reset-button" onClick={onReset}>Reset operations board</button>
    </aside>
  );
}
