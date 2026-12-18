import { useMemo, useState } from 'react';
import { BookingSuccessView } from './components/BookingSuccessView';
import { BookingSummaryCard } from './components/BookingSummaryCard';
import { Header } from './components/Header';
import { ManagerDialog } from './components/ManagerDialog';
import { MovieDetailsPanel } from './components/MovieDetailsPanel';
import { MovieStrip } from './components/MovieStrip';
import { SeatMapPanel } from './components/SeatMapPanel';
import { SecurityDialog } from './components/SecurityDialog';
import {
  MOVIES,
  TICKET_PRICE,
  createBookingRecord,
  getBookedSeatsFor,
  loadBookedSeatsMap,
  loadTicketHistory,
  persistBooking,
  seatFeedbackMessage,
  sortSeatIds,
  type BookingRecord,
} from './data/movies';

export default function App() {
  const [movieIndex, setMovieIndex] = useState(0);
  const [showtime, setShowtime] = useState<string>(MOVIES[0].showtimes[1]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [securityInspected, setSecurityInspected] = useState(false);
  const [pendingSeat, setPendingSeat] = useState<string | null>(null);
  const [managerDialogOpen, setManagerDialogOpen] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(
    'Row E has extra legroom and zero escape from tall people in Row D.'
  );

  const [bookedSeatsMap, setBookedSeatsMap] = useState<Record<string, string[]>>(() =>
    loadBookedSeatsMap()
  );
  const [ticketHistory, setTicketHistory] = useState<BookingRecord[]>(() =>
    loadTicketHistory()
  );
  const [activeBooking, setActiveBooking] = useState<BookingRecord | null>(
    () => loadTicketHistory()[0] || null
  );
  const [view, setView] = useState<'booking' | 'success'>('booking');

  const currentMovie = MOVIES[movieIndex];

  const bookedSeats = useMemo(
    () => getBookedSeatsFor(currentMovie, showtime, bookedSeatsMap),
    [currentMovie, showtime, bookedSeatsMap]
  );

  const selectSeatConfirmed = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev : sortSeatIds([...prev, seatId])
    );
    setFeedbackMessage(seatFeedbackMessage(seatId));
    setShowWarning(false);
  };

  const handleSelectMovie = (idx: number) => {
    const nextMovie = MOVIES[idx];
    setMovieIndex(idx);
    setShowtime(nextMovie.showtimes[0]);
    setSelectedSeats([]);
    setShowWarning(false);
    setFeedbackMessage(`Switched to ${nextMovie.title}. Pick your seats carefully.`);
  };

  const handleSelectShowtime = (nextShowtime: string) => {
    const nextBooked = getBookedSeatsFor(currentMovie, nextShowtime, bookedSeatsMap);
    setShowtime(nextShowtime);
    setSelectedSeats((prev) => prev.filter((seat) => !nextBooked.includes(seat)));
    setShowWarning(false);
    setFeedbackMessage(`Showtime set to ${nextShowtime}.`);
  };

  const handleToggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats((prev) => prev.filter((s) => s !== seatId));
      setFeedbackMessage(`Released ${seatId}. Someone taller will probably take it.`);
      setShowWarning(false);
      return;
    }

    if (!securityInspected) {
      setPendingSeat(seatId);
      return;
    }

    selectSeatConfirmed(seatId);
  };

  const handleRemoveSeat = (seatId: string) => {
    setSelectedSeats((prev) => prev.filter((s) => s !== seatId));
    setFeedbackMessage(`Released ${seatId}. Someone taller will probably take it.`);
  };

  const handleClearSeats = () => {
    setSelectedSeats([]);
    setShowWarning(false);
    setFeedbackMessage('All selected seats released. Fresh slate.');
  };

  const handleApproveSecuritySeat = () => {
    const seatId = pendingSeat;
    setSecurityInspected(true);
    setPendingSeat(null);
    if (seatId) {
      selectSeatConfirmed(seatId);
    }
  };

  const handleConfirmClick = () => {
    if (selectedSeats.length === 0) {
      setShowWarning(true);
      setFeedbackMessage('Pick at least one green seat above to continue booking.');
      const seatMapEl = document.getElementById('seat-map');
      seatMapEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setManagerDialogOpen(true);
  };

  const handleCompleteBooking = () => {
    const record = createBookingRecord(currentMovie, showtime, selectedSeats);
    const { nextBookedMap, nextHistory } = persistBooking(record, bookedSeatsMap);
    setBookedSeatsMap(nextBookedMap);
    setTicketHistory(nextHistory);
    setActiveBooking(record);
    setSelectedSeats([]);
    setShowWarning(false);
    setManagerDialogOpen(false);
    setView('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionId: string) => {
    if (view !== 'booking') {
      setView('booking');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookAnother = () => {
    setView('booking');
    setFeedbackMessage(
      `Previous booking confirmed. Seats are locked for ${currentMovie.title}.`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const total = selectedSeats.length * TICKET_PRICE;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      <Header
        selectedCount={selectedSeats.length}
        hasTickets={ticketHistory.length > 0}
        view={view}
        onGoHome={() => {
          setView('booking');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onJumpToSection={handleJumpToSection}
        onViewTickets={() => {
          if (ticketHistory.length > 0) {
            setActiveBooking((prev) => prev || ticketHistory[0]);
            setView('success');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-8 md:gap-10">
        {view === 'success' && activeBooking ? (
          <BookingSuccessView
            booking={activeBooking}
            history={ticketHistory}
            onSelectBooking={setActiveBooking}
            onBookAnother={handleBookAnother}
          />
        ) : (
          <>
            <MovieStrip
              movies={MOVIES}
              selectedIndex={movieIndex}
              onSelectMovie={handleSelectMovie}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <MovieDetailsPanel
                  movie={currentMovie}
                  selectedShowtime={showtime}
                  onSelectShowtime={handleSelectShowtime}
                />

                <SeatMapPanel
                  bookedSeats={bookedSeats}
                  selectedSeats={selectedSeats}
                  feedbackMessage={feedbackMessage}
                  onToggleSeat={handleToggleSeat}
                />
              </div>

              <BookingSummaryCard
                movieTitle={currentMovie.title}
                showtime={showtime}
                selectedSeats={selectedSeats}
                showWarning={showWarning}
                onRemoveSeat={handleRemoveSeat}
                onClearSeats={handleClearSeats}
                onConfirm={handleConfirmClick}
              />
            </div>
          </>
        )}
      </main>

      <footer className="no-print border-t border-outline-variant/60 bg-surface-container-lowest/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-outline">
          <span>CineRage Auditorium 4 · Midnight Arthouse &amp; Regret</span>
          <span>No crinkly wrappers. No refunds. No exceptions.</span>
        </div>
      </footer>

      <SecurityDialog
        open={pendingSeat !== null}
        seatId={pendingSeat}
        onCancel={() => setPendingSeat(null)}
        onApprove={handleApproveSecuritySeat}
      />

      <ManagerDialog
        open={managerDialogOpen}
        movieTitle={currentMovie.title}
        showtime={showtime}
        selectedSeats={selectedSeats}
        total={total}
        onCancel={() => setManagerDialogOpen(false)}
        onConfirm={handleCompleteBooking}
      />
    </div>
  );
}
