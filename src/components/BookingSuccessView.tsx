import { ArrowLeft, CheckCircle2, Printer } from 'lucide-react';
import { useMemo } from 'react';
import { MOVIES, type BookingRecord } from '../data/movies';
import { MoviePoster } from './MoviePoster';

interface BookingSuccessViewProps {
  booking: BookingRecord;
  history: BookingRecord[];
  onSelectBooking: (record: BookingRecord) => void;
  onBookAnother: () => void;
}

function buildBarcodeBars(seed: string): { x: number; w: number }[] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const bars: { x: number; w: number }[] = [];
  let x = 4;
  let step = 0;
  while (x < 236) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const width = (Math.abs(hash) % 3) + 1.5;
    const gap = ((Math.abs(hash >>> 3) % 3) + 1.5) * (step % 4 === 0 ? 1.4 : 1);
    bars.push({ x, w: width });
    x += width + gap;
    step += 1;
  }
  return bars;
}

export function BookingSuccessView({
  booking,
  history,
  onSelectBooking,
  onBookAnother,
}: BookingSuccessViewProps) {
  const movie = MOVIES.find((m) => m.id === booking.movieId);
  const bars = useMemo(() => buildBarcodeBars(booking.bookingId + booking.seats.join('')), [
    booking.bookingId,
    booking.seats,
  ]);

  return (
    <section
      aria-labelledby="booking-confirmed-heading"
      className="flex flex-col items-center gap-8 animate-surface-in"
    >
      {/* Top confirmation header */}
      <div className="text-center max-w-xl flex flex-col items-center gap-2 no-print">
        <div className="inline-flex items-center gap-2 text-tertiary text-xs font-semibold uppercase tracking-widest">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>Booking Confirmed</span>
        </div>
        <h1
          id="booking-confirmed-heading"
          className="font-headline text-[30px] md:text-[42px] leading-tight font-bold text-on-surface text-balance"
        >
          Your{' '}
          <span className="font-display italic font-normal text-primary text-[36px] md:text-[48px]">
            Questionable
          </span>{' '}
          Seats Are Locked
        </h1>
        <p className="text-sm text-on-surface-variant text-pretty">
          Present this pass at Hall 04. Those seats are now marked booked on the
          auditorium map.
        </p>
      </div>

      {/* Serrated Ticket Stub */}
      <article className="print-ticket-card w-full max-w-2xl rounded-lg bg-surface-container border border-outline-variant shadow-[0_0_48px_rgba(225,29,72,0.2)] overflow-hidden">
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-28 sm:w-32 shrink-0 aspect-[2/3] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <MoviePoster
              src={booking.poster}
              alt={`${booking.movieTitle} poster`}
              title={booking.movieTitle}
              fallbackGradient={
                movie?.fallbackGradient || 'from-[#2a1220] via-[#1b1428] to-[#0f0d16]'
              }
            />
          </div>

          <div className="flex-1 w-full flex flex-col gap-4 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Hall 04 • IMAX
                </p>
                <h2 className="font-headline text-2xl font-bold text-on-surface mt-0.5 leading-snug">
                  {booking.movieTitle}
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  {booking.genre} · {booking.duration} · {booking.rating}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-xs bg-surface-container-lowest border border-outline-variant text-xs font-semibold text-primary tabular-nums whitespace-nowrap">
                {booking.bookingId}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-outline-variant">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-outline font-semibold">
                  Showtime
                </span>
                <span className="block text-sm font-semibold text-on-surface tabular-nums mt-0.5">
                  {booking.showtime}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-outline font-semibold">
                  Seats ({booking.seats.length})
                </span>
                <span className="block text-sm font-semibold text-secondary tabular-nums mt-0.5">
                  {booking.seats.join(', ')}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-outline font-semibold">
                  Total Paid
                </span>
                <span className="block text-sm font-semibold text-primary tabular-nums mt-0.5">
                  ₹{booking.total}
                </span>
              </div>
            </div>

            <p className="text-xs italic text-on-surface-variant leading-relaxed">
              Manager verdict: &ldquo;{booking.managerNote}&rdquo;
            </p>
          </div>
        </div>

        {/* Perforation divider with serrated ticket cutouts */}
        <div className="relative h-6 flex items-center bg-surface-container-low ticket-serrated">
          <div className="w-full border-t border-dashed border-outline-variant mx-6" />
        </div>

        {/* Stub footer with deterministic barcode */}
        <div className="bg-surface-container-low px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <svg
              viewBox="0 0 240 44"
              className="w-56 h-11 text-on-surface"
              role="img"
              aria-label={`Ticket barcode for booking ${booking.bookingId}`}
            >
              {bars.map((bar, idx) => (
                <rect
                  key={idx}
                  x={bar.x}
                  y={2}
                  width={bar.w}
                  height={40}
                  rx={0.5}
                  fill="currentColor"
                />
              ))}
            </svg>
            <span className="text-[11px] text-outline tabular-nums tracking-widest">
              {booking.bookingId} · {booking.bookedAt}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface-container-high border border-outline-variant text-sm font-semibold text-on-surface hover:border-secondary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Pass</span>
            </button>
            <button
              type="button"
              onClick={onBookAnother}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.45)] hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Book Another</span>
            </button>
          </div>
        </div>
      </article>

      {/* Previous bookings switcher (if >1 ticket in localStorage) */}
      {history.length > 1 && (
        <div className="w-full max-w-2xl no-print flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-outline">
            Recent Passes ({history.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {history.map((item) => {
              const active = item.bookingId === booking.bookingId;
              return (
                <button
                  key={item.bookingId}
                  type="button"
                  onClick={() => onSelectBooking(item)}
                  className={`cursor-pointer text-left rounded-md border p-3.5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'border-primary bg-surface-container-high'
                      : 'border-outline-variant bg-surface-container hover:border-secondary'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-on-surface truncate">
                      {item.movieTitle}
                    </p>
                    <p className="text-xs text-on-surface-variant tabular-nums truncate">
                      {item.showtime} · {item.seats.join(', ')}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary tabular-nums shrink-0">
                    ₹{item.total}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
