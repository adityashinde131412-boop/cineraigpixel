import { Clapperboard, MapPin, Ticket } from 'lucide-react';

interface HeaderProps {
  selectedCount: number;
  hasTickets: boolean;
  view: 'booking' | 'success';
  onGoHome: () => void;
  onJumpToSection: (sectionId: string) => void;
  onViewTickets: () => void;
}

export function Header({
  selectedCount,
  hasTickets,
  view,
  onGoHome,
  onJumpToSection,
  onViewTickets,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand mark */}
        <button
          type="button"
          onClick={onGoHome}
          className="cursor-pointer flex items-center gap-2.5 group rounded-sm text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-primary-container text-on-primary-container shadow-[0_0_18px_rgba(225,29,72,0.55)] transition-transform duration-150 group-hover:scale-[1.03]">
            <Clapperboard className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-headline text-[20px] font-bold text-on-surface leading-none tracking-tight whitespace-nowrap">
              Cine
              <span className="font-display italic text-primary font-normal text-[23px] ml-0.5">
                Rage
              </span>
            </span>
            <span className="text-[11px] font-semibold uppercase text-outline tracking-wider whitespace-nowrap mt-0.5">
              Midnight Arthouse &amp; Regret
            </span>
          </span>
        </button>

        {/* Navigation links */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => onJumpToSection('now-showing')}
            className="cursor-pointer text-sm font-semibold text-on-surface hover:text-primary transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Now Showing
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('seat-map')}
            className="cursor-pointer text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Seat Grid
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('booking-summary')}
            className="cursor-pointer text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Checkout
          </button>
          {hasTickets && (
            <button
              type="button"
              onClick={onViewTickets}
              className={`cursor-pointer text-sm font-semibold transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                view === 'success'
                  ? 'text-primary'
                  : 'text-secondary hover:text-on-surface'
              }`}
            >
              My Tickets
            </button>
          )}
        </nav>

        {/* Hall badge + primary seat counter action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant whitespace-nowrap shrink-0">
            <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold text-on-surface-variant tracking-wide">
              Hall 04 • IMAX
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (view === 'success' && hasTickets) {
                onGoHome();
              } else {
                onJumpToSection('booking-summary');
              }
            }}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-secondary-container text-on-secondary-container border border-outline-variant text-sm font-semibold whitespace-nowrap shrink-0 hover:brightness-110 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Ticket className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="tabular-nums whitespace-nowrap">
              {selectedCount} {selectedCount === 1 ? 'Seat' : 'Seats'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
