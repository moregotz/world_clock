import { useState, type FormEvent } from 'react';

interface WorldClockFormProps {
  onAdd: (name: string, timeZone: number) => void;
}

const MIN_TIME_ZONE = -12;
const MAX_TIME_ZONE = 14;

export default function WorldClockForm({ onAdd }: WorldClockFormProps) {
  const [name, setName] = useState<string>('');
  const [timeZoneInput, setTimeZoneInput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (trimmedName === '') {
      setError('Введите название часов!');
      return;
    }

    const normalized = timeZoneInput.trim().replace(',', '.');
    const timeZone = Number(normalized);

    if (normalized === '' || !Number.isFinite(timeZone)) {
      setError('Введите временную зону!');
      return;
    }

    if (timeZone < MIN_TIME_ZONE || timeZone > MAX_TIME_ZONE) {
      setError(`Смещение должно быть в диапазоне от ${MIN_TIME_ZONE} до +${MAX_TIME_ZONE} часов.`);
      return;
    }

    onAdd(trimmedName, timeZone);
    setName('');
    setTimeZoneInput('');
    setError(null);
  };

  return (
    <form className="clocks_form" onSubmit={handleSubmit} noValidate>
      <div className="clocks_form__row">
        <div className="clocks_naming">
          <label className="title" htmlFor="clock-name">
            Название
          </label>
          <input
            id="clock-name"
            className="clockName_input"
            type="text"
            placeholder="Введите название часов"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error !== null) setError(null);
            }}
          />
        </div>

        <div className="time_zone">
          <label className="title" htmlFor="clock-zone">
            Временная зона
          </label>
          <input
            id="clock-zone"
            className="zone_input"
            type="text"
            inputMode="decimal"
            placeholder="Введите временную зону"
            value={timeZoneInput}
            onChange={(event) => {
              setTimeZoneInput(event.target.value);
              if (error !== null) setError(null);
            }}
          />
        </div>

        <div className="add_button">
          <button type="submit" className="add-btn">
            Добавить
          </button>
        </div>
      </div>
    </form>
  );
}
