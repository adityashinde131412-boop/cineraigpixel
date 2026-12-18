import { X } from 'lucide-react';
import { COLS, ROWS } from '../data/movies';

interface SeatMapPanelProps {
  bookedSeats: string[];
  selectedSeats: string[];
  feedbackMessage: string;
  onToggleSeat: (seatId: string) => void;
}

export function SeatMapPanel({
  bookedSeats,
  selectedSeats,
  feedbackMessage,
  onToggleSeat,
}: SeatMapPanelProps) {
  return (
    <section
      id="seat-map"
      aria-labelledby="seat-map-heading"
      className="rounded-md bg-surface-container-low border border-outline-variant p-4 sm:p-6 flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="seat-map-heading"
          className="font-headline text-[20px] leading-[26px] font-bold text-on-surface"
        >
          Auditorium Seat Map
        </h2>

        {/* Legend */}
        <div
          className="flex flex-wrap items-center gap-4"
          aria-label="Seat status legend"
        >
          <div className="flex items-center gap-1.5">
            <span
              className="w-4 h-4 rounded-xs bg-tertiary-container/40 border border-tertiary inline-block"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-tertiary tracking-wide">
              Available
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="w-4 h-4 rounded-xs bg-secondary-container border border-secondary shadow-[0_0_10px_rgba(211,187,255,0.6)] inline-block"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-secondary tracking-wide">
              Selected
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="w-4 h-4 rounded-xs bg-surface-container-highest border border-outline-variant/60 opacity-60 inline-flex items-center justify-center text-outline"
              aria-hidden="true"
            >
              <X className="w-3 h-3" strokeWidth={2.5} />
            </span>
            <span className="text-xs font-semibold text-outline tracking-wide">
              Booked
            </span>
          </div>
        </div>
      </div>

      {/* Curved Cinema Screen SVG Indicator */}
      <div className="flex flex-col items-center gap-1.5 pt-2 pb-3">
        <div className="w-full max-w-lg px-4">
          <svg
            viewBox="0 0 600 44"
            className="w-full h-10 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="screenCurveGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#592DA2" />
                <stop offset="50%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#592DA2" />
              </linearGradient>
              <linearGradient
                id="screenGlowGrad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#592DA2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#1C1A24" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 16 32 Q 300 4 584 32 L 560 44 Q 300 20 40 44 Z"
              fill="url(#screenGlowGrad)"
            />
            <path
              d="M 16 32 Q 300 4 584 32"
              fill="none"
              stroke="url(#screenCurveGrad)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary text-center">
          Curved Cinema Screen — Eyes Front, Phones Off
        </span>
      </div>

      {/* Interactive Seat Grid (Rows A–E, 4 + aisle + 4) */}
      <div className="pb-1 overflow-x-auto">
        <div
          className="w-full max-w-xl mx-auto min-w-[300px] flex flex-col gap-2.5"
          role="grid"
          aria-label="Cinema seats rows A to E"
        >
          {ROWS.map((row) => (
            <div
              key={row}
              role="row"
              className="grid grid-cols-[16px_1fr_10px_1fr_16px] sm:grid-cols-[24px_1fr_24px_1fr_24px] items-center gap-1.5 sm:gap-2"
            >
              <span className="text-xs font-semibold text-outline text-center">
                {row}
              </span>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {COLS.slice(0, 4).map((col) => {
                  const seatId = `${row}${col}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <SeatButton
                      key={seatId}
                      seatId={seatId}
                      isBooked={isBooked}
                      isSelected={isSelected}
                      onToggle={onToggleSeat}
                    />
                  );
                })}
              </div>

              <div
                className="text-center text-xs text-outline/40 select-none"
                aria-hidden="true"
              >
                •
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {COLS.slice(4, 8).map((col) => {
                  const seatId = `${row}${col}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <SeatButton
                      key={seatId}
                      seatId={seatId}
                      isBooked={isBooked}
                      isSelected={isSelected}
                      onToggle={onToggleSeat}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-semibold text-outline text-center">
                {row}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p
        className="text-center text-xs text-on-surface-variant min-h-[20px]"
        aria-live="polite"
      >
        {feedbackMessage}
      </p>
    </section>
  );
}

interface SeatButtonProps {
  seatId: string;
  isBooked: boolean;
  isSelected: boolean;
  onToggle: (seatId: string) => void;
}

function SeatButton({
  seatId,
  isBooked,
  isSelected,
  onToggle,
}: SeatButtonProps) {
  if (isBooked) {
    return (
      <button
        type="button"
        disabled
        aria-label={`Seat ${seatId} booked`}
        className="h-10 rounded-t-sm rounded-b-xs bg-surface-container-highest border border-outline-variant/60 text-outline opacity-60 cursor-not-allowed flex items-center justify-center"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Seat ${seatId}${isSelected ? ' selected' : ' available'}`}
      aria-pressed={isSelected}
      onClick={() => onToggle(seatId)}
      className={`h-10 cursor-pointer select-none rounded-t-sm rounded-b-xs border text-xs font-semibold tabular-nums transition-all duration-150 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isSelected
          ? 'bg-secondary-container border-secondary text-on-secondary-container shadow-[0_0_16px_rgba(211,187,255,0.55)]'
          : 'bg-tertiary-container/40 border-tertiary text-on-tertiary-container hover:bg-tertiary-container/70'
      }`}
    >
      {seatId}
    </button>
  );
}
