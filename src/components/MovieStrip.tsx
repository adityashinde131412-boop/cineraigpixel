import type { Movie } from '../data/movies';
import { MoviePoster } from './MoviePoster';

interface MovieStripProps {
  movies: Movie[];
  selectedIndex: number;
  onSelectMovie: (index: number) => void;
}

export function MovieStrip({
  movies,
  selectedIndex,
  onSelectMovie,
}: MovieStripProps) {
  return (
    <section
      id="now-showing"
      aria-labelledby="now-showing-heading"
      className="flex flex-col gap-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1
          id="now-showing-heading"
          className="font-headline text-[30px] leading-[36px] md:text-[44px] md:leading-[48px] font-bold tracking-[-0.5px] text-on-surface text-balance"
        >
          Select Your{' '}
          <span className="font-display italic font-normal text-primary text-[34px] md:text-[50px]">
            Questionable
          </span>{' '}
          Feature
        </h1>
        <p className="text-xs md:text-sm text-on-surface-variant whitespace-nowrap">
          Four pretentious screenings. Zero refunds.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {movies.map((movie, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={movie.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectMovie(idx)}
              className={`group cursor-pointer text-left h-full rounded-md border p-2.5 flex flex-col gap-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isSelected
                  ? 'border-primary-container shadow-[0_0_22px_rgba(225,29,72,0.32)] bg-surface-container-high'
                  : 'border-outline-variant bg-surface-container hover:border-secondary hover:bg-surface-container-high'
              }`}
            >
              <div className="w-full aspect-[2/3] rounded-sm overflow-hidden bg-surface-container-lowest relative">
                <MoviePoster
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  title={movie.title}
                  fallbackGradient={movie.fallbackGradient}
                  className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-xs bg-surface-container-lowest/95 border border-outline-variant text-xs font-semibold text-on-surface tabular-nums">
                  {movie.duration}
                </span>
              </div>

              <div className="px-1 pb-1 flex flex-col gap-0.5">
                <h3 className="text-base font-semibold text-on-surface leading-snug">
                  {movie.title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isSelected ? 'text-primary font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  {isSelected ? `Selected • ${movie.genre}` : movie.genre}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
