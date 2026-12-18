import { Ticket, X } from 'lucide-react';
import { TICKET_PRICE } from '../data/movies';

interface BookingSummaryCardProps {
  movieTitle: string;
  showtime: string;
  selectedSeats: string[];
  showWarning: boolean;
  onRemoveSeat: (seatId: string) => void;
  onClearSeats: () => void;
  onConfirm: () => void;
}

export function BookingSummaryCard({
  movieTitle,
  showtime,
  selectedSeats,
  showWarning,
  onRemoveSeat,
  onClearSeats,
  onConfirm,
}: BookingSummaryCardProps) {
  const count = selectedSeats.length;
  const total = count * TICKET_PRICE;

  return (
    <aside id="booking-summary" className="lg:col-span-4 lg:sticky lg:top-24">
      <article className="rounded-md bg-surface-container border border-outline-variant p-6 flex flex-col gap-5">
        <header className="flex items-start justify-between gap-3 pb-4 border-b border-outline-variant">
          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
              Booking Summary
            </h2>
            <p className="text-xs text-on-surface-variant tabular-nums truncate">
              {movieTitle} • {showtime}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-xs bg-secondary-container text-on-secondary-container text-xs font-semibold tabular-nums whitespace-nowrap shrink-0">
            ₹{TICKET_PRICE} / seat
          </span>
        </header>

        {/* Selected seat chips */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase text-outline tracking-wider">
              Selected Seats
            </span>
            {count > 0 && (
              <button
                type="button"
                onClick={onClearSeats}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 min-h-[32px]">
            {count === 0 ? (
              <span className="text-xs text-outline">
                No seats selected yet.
              </span>
            ) : (
              selectedSeats.map((seatId) => (
                <span
                  key={seatId}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xs bg-secondary-container text-on-secondary-container border border-outline-variant text-xs font-semibold tabular-nums"
                >
                  <span>{seatId}</span>
                  <button
                    type="button"
                    aria-label={`Remove seat ${seatId}`}
                    onClick={() => onRemoveSeat(seatId)}
                    className="cursor-pointer inline-flex items-center justify-center rounded-xs hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        {/* Price breakdown */}
        <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant">
          <div className="flex items-center justify-between text-sm text-on-surface-variant">
            <span>
              Tickets ({count} × ₹{TICKET_PRICE})
            </span>
            <span className="tabular-nums text-on-surface font-medium">
              ₹{total}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-on-surface-variant">
            <span>Manager Glare Surcharge</span>
            <span className="tabular-nums text-tertiary font-semibold">
              ₹0 (Waived)
            </span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
            <span className="font-headline text-lg font-bold text-on-surface">
              Total
            </span>
            <span className="font-headline text-[22px] font-bold text-primary tabular-nums">
              ₹{total}
            </span>
          </div>
        </div>

        {showWarning && (
          <div
            role="alert"
            className="rounded-sm bg-error-container/50 border border-error p-3 animate-surface-in"
          >
            <p className="text-xs leading-[18px] text-on-error-container font-medium">
              Picking at least one seat is generally required before sitting in it.
            </p>
          </div>
        )}

        {/* Confirm CTA */}
        <footer className="pt-1 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_0_26px_rgba(225,29,72,0.6)] hover:shadow-[0_0_36px_rgba(225,29,72,0.85)] hover:brightness-110 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Ticket className="w-4 h-4" aria-hidden="true" />
            <span>Confirm Booking</span>
          </button>
          <p className="text-center text-xs text-outline leading-relaxed">
            Warning: Clicking initiates mandatory emotional interrogation.
          </p>
        </footer>
      </article>
    </aside>
  );
}
