import { useState } from 'react';
import WorldClockForm from './components/WorldClockForm/WorldClockForm';
import WorldClockList from './components/WorldClockList/WorldClockList';
import type { ClockConfig } from './components/WorldClock/WorldClock';

let idCounter = 0;

function createId(): string {
  idCounter += 1;
  return `${Date.now()}-${idCounter}`;
}

const INITIAL_CLOCKS: ClockConfig[] = [
  { id: createId(), name: 'Moscow', timeZone: 3 },
  { id: createId(), name: 'London', timeZone: 0 },
];

export default function App() {
  const [clocks, setClocks] = useState<ClockConfig[]>(INITIAL_CLOCKS);

  const handleAdd = (name: string, timeZone: number): void => {
    setClocks((prev) => [...prev, { id: createId(), name, timeZone }]);
  };

  const handleRemove = (id: string): void => {
    setClocks((prev) => prev.filter((clock) => clock.id !== id));
  };

  return (
    <div className="app">
      <h1 className="app__title">Мировые часы</h1>

      <WorldClockForm onAdd={handleAdd} />

      <WorldClockList clocks={clocks} onRemove={handleRemove} />
    </div>
  );
}
