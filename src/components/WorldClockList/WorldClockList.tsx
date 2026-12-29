import WorldClock from '../WorldClock/WorldClock';
import type { ClockConfig } from '../WorldClock/WorldClock';

interface WorldClockListProps {
  clocks: ClockConfig[];
  onRemove: (id: string) => void;
}

export default function WorldClockList({ clocks, onRemove }: WorldClockListProps) {

  return (
    <div className="clocks_list">
      {clocks.map((clock) => (
        <WorldClock key={clock.id} {...clock} onRemove={onRemove} />
      ))}
    </div>
  );
}