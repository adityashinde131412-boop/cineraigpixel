import type { Movie } from '../data/movies';
import { MoviePoster } from './MoviePoster';

interface MovieDetailsPanelProps {
  movie: Movie;
  selectedShowtime: string;
  onSelectShowtime: (showtime: string) => void;
}

export function MovieDetailsPanel({
  movie,
  selectedShowtime,
  onSelectShowtime,
}: MovieDetailsPanelProps) {
  return (
    <section
      id="movie-details"
      aria-labelledby="selected-movie-title"
      className="rounded-md bg-surface-container border border-outline-variant p-5 md:p-6 flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row gap-5 md:gap-6 items-start">
        <div className="w-28 sm:w-32 shrink-0 aspect-[2/3] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-lowest relative">
          <MoviePoster
            src={movie.poster}
            alt={`${movie.title} poster`}
            title={movie.title}
            fallbackGradient={movie.fallbackGradient}
          />
          <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-xs bg-surface-container-lowest/90 border border-outline-variant text-[11px] font-semibold text-primary tracking-wide">
            {movie.rating}
          </span>
        </div>

        <div className="flex-1 flex flex-col gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container border border-outline-variant text-xs font-semibold">
              {movie.genre}
            </span>
            <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
              {movie.duration}
            </span>
            <span className="text-xs font-semibold text-secondary">
              {movie.format}
            </span>
          </div>

          <h2
            id="selected-movie-title"
            className="font-headline text-[26px] md:text-[28px] leading-[34px] font-bold tracking-[-0.25px] text-on-surface text-balance"
          >
            {movie.title}
          </h2>

          <p className="text-sm leading-[22px] text-on-surface-variant text-pretty max-w-prose">
            {movie.synopsis}
          </p>

          <p className="text-xs leading-[18px] text-primary italic pt-0.5">
            {movie.snark}
          </p>
        </div>
      </div>

      {/* Showtime selection */}
      <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase text-outline tracking-wider">
            Select Showtime
          </span>
          <span className="text-xs text-on-surface-variant">
            Tonight • Auditorium 4
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-2.5"
          role="group"
          aria-label="Showtimes"
        >
          {movie.showtimes.map((time) => {
            const active = time === selectedShowtime;
            return (
              <button
                key={time}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectShowtime(time)}
                className={`cursor-pointer inline-flex items-center px-4 py-2 rounded-sm border text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'bg-primary-container text-on-primary-container border-primary shadow-[0_0_16px_rgba(225,29,72,0.5)]'
                    : 'bg-surface-container-high text-on-surface border-outline-variant hover:border-secondary hover:bg-secondary-container hover:text-on-secondary-container'
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
