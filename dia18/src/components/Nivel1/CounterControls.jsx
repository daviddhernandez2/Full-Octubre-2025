import { useCounter } from "../../context/CounterContext.jsx";

export default function CounterControls() {
  const { count, increment, decrement } = useCounter();

  return (
    <div className="widget">
      <h3 className="widget-title">CounterContext</h3>
      <p className="widget-label">Contador global</p>
      <p className="widget-value big">{count}</p>
      <div className="btn-group">
        <button className="btn outline" onClick={decrement}>
          -1
        </button>
        <button className="btn primary" onClick={increment}>
          +1
        </button>
      </div>
      <p className="widget-caption">
        Cualquier componente puede leer y modificar este contador.
      </p>
    </div>
  );
}