import { useEffect, useState } from 'react';

export interface ClockConfig {
  id: string;
  name: string;
  timeZone: number;
}

interface WorldClockProps extends ClockConfig {
  onRemove: (id: string) => void;
}

interface ClockAngles {
  hours: number;
  minutes: number;
  seconds: number;
}

function getCityDate(now: Date, timeZone: number): Date {
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + timeZone * 3600000);
}

function formatCityTime(cityDate: Date): string {
  return cityDate.toLocaleTimeString('ru-RU', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function getClockAngles(cityDate: Date): ClockAngles {
  const seconds = cityDate.getSeconds();
  const minutes = cityDate.getMinutes();
  const hours = cityDate.getHours();

  return {
    seconds: seconds * 6,
    minutes: minutes * 6 + seconds * 0.1,
    hours: (hours % 12) * 30 + minutes * 0.5,
  };
}

function formatUtcOffset(timeZone: number): string {
  const sign = timeZone < 0 ? '−' : '+';
  const abs = Math.abs(timeZone);
  const hours = Math.trunc(abs);
  const minutes = Math.round((abs - hours) * 60);

  return minutes === 0
    ? `UTC${sign}${hours}`
    : `UTC${sign}${hours}:${String(minutes).padStart(2, '0')}`;
}

export default function WorldClock({ id, name, timeZone, onRemove }: WorldClockProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, []);

  const cityDate = getCityDate(now, timeZone);
  const angles = getClockAngles(cityDate);
  const digitalTime = formatCityTime(cityDate);
  const utcOffset = formatUtcOffset(timeZone);

  return (
    <article className="clock">
      <h3 className="clock__name">{name}</h3>

      <div className="clock__dial-wrap">
        <svg
          className="clock__dial"
          viewBox="0 0 100 100"
          role="img"
        >
          <circle className="clock__face" cx="50" cy="50" r="46" />

          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              className="clock__tick"
              x1="50"
              y1="6.5"
              x2="50"
              y2="11"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}

          <g transform={`rotate(${angles.hours} 50 50)`}>
            <line className="clock__hand clock__hand--hours" x1="50" y1="50" x2="50" y2="27" />
            <polygon className="clock__arrow" points="50,20 47,29.5 53,29.5" />
          </g>

          <g transform={`rotate(${angles.minutes} 50 50)`}>
            <line className="clock__hand clock__hand--minutes" x1="50" y1="50" x2="50" y2="18" />
            <polygon className="clock__arrow" points="50,10.5 47.3,19.5 52.7,19.5" />
          </g>

          <g transform={`rotate(${angles.seconds} 50 50)`}>
            <line className="clock__hand clock__hand--seconds-tail" x1="50" y1="50" x2="50" y2="66" />
            <line className="clock__hand clock__hand--seconds" x1="50" y1="50" x2="50" y2="11" />
            <circle className="clock__pin" cx="50" cy="50" r="2.6" />
          </g>
        </svg>

        <button
          type="button"
          className="clock__remove"
          onClick={() => onRemove(id)}
          title="Удалить часы"
        >✕</button>
      </div>

      <div className="clock__digital">{digitalTime}</div>
      <div className="clock__offset">{utcOffset}</div>
    </article>
  );
}
