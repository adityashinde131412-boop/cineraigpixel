export interface Movie {
  id: string;
  title: string;
  duration: string;
  genre: string;
  rating: string;
  format: string;
  poster: string;
  fallbackGradient: string;
  synopsis: string;
  snark: string;
  showtimes: string[];
  bookedByTime: Record<string, string[]>;
}

export interface BookingRecord {
  movieId: string;
  movieTitle: string;
  poster: string;
  genre: string;
  duration: string;
  format: string;
  rating: string;
  showtime: string;
  seats: string[];
  total: number;
  bookingId: string;
  bookedAt: string;
  managerNote: string;
}

export const TICKET_PRICE = 200;

export const ROWS = ['A', 'B', 'C', 'D', 'E'] as const;
export const COLS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export const MOVIES: Movie[] = [
  {
    id: 'velvet-alibi',
    title: 'Velvet Alibi',
    duration: '2h 14m',
    genre: 'Neo-Noir Thriller',
    rating: 'R-18',
    format: '4K Laser • Dolby Atmos',
    poster: '/src/assets/images/poster_velvet_alibi_1797611596475.jpg',
    fallbackGradient: 'from-[#2a1220] via-[#1b1428] to-[#0f0d16]',
    synopsis:
      'A chain-smoking detective spends 134 minutes staring at rain-slicked pavement while whispering metaphors nobody asked for.',
    snark:
      'Critic note: "45 minutes of pure silence. Ideal for people who forgot to charge their phone."',
    showtimes: ['18:30', '20:15 IMAX', '22:45 Midnight', '00:30 Regret'],
    bookedByTime: {
      '18:30': ['A3', 'A4', 'B5', 'C1', 'D6'],
      '20:15 IMAX': ['A2', 'B4', 'B5', 'C2', 'C7', 'D3', 'E8'],
      '22:45 Midnight': ['A1', 'A8', 'C3', 'C4', 'D4', 'D5'],
      '00:30 Regret': ['B2', 'D7', 'E1'],
    },
  },
  {
    id: 'midnight-espresso',
    title: 'Midnight Espresso',
    duration: '2h 48m',
    genre: 'Pretentious Arthouse',
    rating: 'NR',
    format: '35mm Print • Mono',
    poster: '/src/assets/images/poster_midnight_espresso_1797611594418.jpg',
    fallbackGradient: 'from-[#261c2e] via-[#1c1a24] to-[#0f0d16]',
    synopsis:
      'Three filmmakers argue over a single lukewarm espresso in an empty Parisian theater until everyone leaves.',
    snark:
      'Critic note: "Won 14 festival awards; zero audiences stayed past the intermission."',
    showtimes: ['19:00', '21:30 35mm', '23:55'],
    bookedByTime: {
      '19:00': ['B3', 'B4', 'C5', 'D2'],
      '21:30 35mm': ['A4', 'A5', 'C4', 'C5', 'E4', 'E5'],
      '23:55': ['A1', 'B7', 'D8'],
    },
  },
  {
    id: 'neon-requiem',
    title: 'Neon Requiem',
    duration: '1h 58m',
    genre: 'Cyber-Noir Action',
    rating: 'R-18',
    format: 'IMAX • Bass Boosted',
    poster: '/src/assets/images/poster_neon_requiem_1797611596519.jpg',
    fallbackGradient: 'from-[#321238] via-[#1d142a] to-[#0f0d16]',
    synopsis:
      'A rogue courier outruns neon-drenched corporate assassins while a synth bassline vibrates your fillings loose.',
    snark:
      'Critic note: "Dialogue is 12% plot, 88% brooding on wet rooftops."',
    showtimes: ['18:00', '20:45 IMAX', '23:15'],
    bookedByTime: {
      '18:00': ['A6', 'B1', 'C6', 'D4', 'D5'],
      '20:45 IMAX': ['B3', 'B4', 'B5', 'B6', 'C3', 'C6', 'D2', 'D7'],
      '23:15': ['A2', 'C1', 'E3', 'E4'],
    },
  },
  {
    id: 'last-matinee',
    title: 'The Last Matinee',
    duration: '2h 05m',
    genre: 'Psychological Horror',
    rating: 'R-18',
    format: 'Dolby Atmos',
    poster: '/src/assets/images/poster_last_matinee_1797611597860.jpg',
    fallbackGradient: 'from-[#0d2624] via-[#1c1a24] to-[#0f0d16]',
    synopsis:
      'The projector refuses to stop rolling, and the velvet seats begin judging the audience for sneaking in outside snacks.',
    snark:
      'Critic note: "Do not sit in Row E if you value your ankles."',
    showtimes: ['19:30', '22:00', '01:00'],
    bookedByTime: {
      '19:30': ['A1', 'A2', 'C5', 'D6'],
      '22:00': ['B2', 'B7', 'C4', 'D3', 'D4', 'E6'],
      '01:00': ['E1', 'E2', 'E7', 'E8'],
    },
  },
];

const MANAGER_NOTES = [
  'Approved reluctantly. Your pockets will be eyeballed at Door 4.',
  'Cleared for entry. If a candy wrapper rustles, the house lights come on.',
  'Validated. Please act like you understood the ending during the credits.',
  'Stamped with mild suspicion. Enjoy the 22 minutes of unskippable trailers.',
];

const STORAGE_BOOKED_KEY = 'cinerage_booked_seats';
const STORAGE_LATEST_KEY = 'cinerage_booking';
const STORAGE_HISTORY_KEY = 'cinerage_ticket_history';

export function bookingKey(movieId: string, showtime: string): string {
  return `${movieId}::${showtime}`;
}

export function loadBookedSeatsMap(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, string[]>;
      }
    }
  } catch {
    // Ignore storage read failures
  }
  return {};
}

export function saveBookedSeatsMap(map: Record<string, string[]>): void {
  try {
    localStorage.setItem(STORAGE_BOOKED_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage write failures
  }
}

export function loadTicketHistory(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as BookingRecord[];
      }
    }
    const latest = localStorage.getItem(STORAGE_LATEST_KEY);
    if (latest) {
      const parsed = JSON.parse(latest);
      if (parsed && typeof parsed === 'object' && parsed.bookingId) {
        return [
          {
            ...parsed,
            total: Number(parsed.total) || 0,
            format: parsed.format || '4K Laser • Dolby Atmos',
            rating: parsed.rating || 'R-18',
            bookedAt: parsed.bookedAt || new Date().toLocaleDateString('en-IN'),
            managerNote: parsed.managerNote || MANAGER_NOTES[0],
          } as BookingRecord,
        ];
      }
    }
  } catch {
    // Ignore storage read failures
  }
  return [];
}

export function persistBooking(record: BookingRecord, bookedSeatsMap: Record<string, string[]>): {
  nextBookedMap: Record<string, string[]>;
  nextHistory: BookingRecord[];
} {
  const key = bookingKey(record.movieId, record.showtime);
  const existing = Array.isArray(bookedSeatsMap[key]) ? bookedSeatsMap[key] : [];
  const nextBookedMap: Record<string, string[]> = {
    ...bookedSeatsMap,
    [key]: Array.from(new Set([...existing, ...record.seats])),
  };

  const prevHistory = loadTicketHistory().filter((item) => item.bookingId !== record.bookingId);
  const nextHistory = [record, ...prevHistory].slice(0, 12);

  try {
    localStorage.setItem(STORAGE_LATEST_KEY, JSON.stringify(record));
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(nextHistory));
    saveBookedSeatsMap(nextBookedMap);
  } catch {
    // Ignore storage write failures
  }

  return { nextBookedMap, nextHistory };
}

export function getBookedSeatsFor(
  movie: Movie,
  showtime: string,
  bookedSeatsMap: Record<string, string[]>
): string[] {
  const defaults = movie.bookedByTime[showtime] || [];
  const persisted = bookedSeatsMap[bookingKey(movie.id, showtime)] || [];
  return Array.from(new Set([...defaults, ...persisted]));
}

export function sortSeatIds(seats: string[]): string[] {
  return [...seats].sort((a, b) => {
    const rowDiff = a.charCodeAt(0) - b.charCodeAt(0);
    if (rowDiff !== 0) return rowDiff;
    return Number(a.slice(1)) - Number(b.slice(1));
  });
}

export function seatFeedbackMessage(seatId: string): string {
  const rowLetter = seatId[0];
  if (rowLetter === 'A') {
    return `Selected ${seatId}. Enjoy straining your neck in Row A.`;
  }
  if (rowLetter === 'E') {
    return `Selected ${seatId}. Back row: maximum legroom, minimum screen size.`;
  }
  return `Selected ${seatId}. Optimal sightline for judging everyone else's snacks.`;
}

export function createBookingRecord(movie: Movie, showtime: string, seats: string[]): BookingRecord {
  const num = Math.floor(1000 + Math.random() * 9000);
  const bookingId = `CR-${num}`;
  const noteIdx = num % MANAGER_NOTES.length;
  const now = new Date();
  const bookedAt = now.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    movieId: movie.id,
    movieTitle: movie.title,
    poster: movie.poster,
    genre: movie.genre,
    duration: movie.duration,
    format: movie.format,
    rating: movie.rating,
    showtime,
    seats: sortSeatIds(seats),
    total: seats.length * TICKET_PRICE,
    bookingId,
    bookedAt,
    managerNote: MANAGER_NOTES[noteIdx],
  };
}
