import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ManagerDialogProps {
  open: boolean;
  movieTitle: string;
  showtime: string;
  selectedSeats: string[];
  total: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ManagerDialog({
  open,
  movieTitle,
  showtime,
  selectedSeats,
  total,
  onCancel,
  onConfirm,
}: ManagerDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    confirmRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dim/85 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="manager-dialog-title"
        aria-describedby="manager-dialog-desc"
        className="w-full max-w-md rounded-lg bg-surface-container border border-primary-container text-on-surface shadow-[0_0_48px_rgba(225,29,72,0.35)] animate-surface-in"
      >
        <div className="p-6 flex flex-col gap-5">
          <header className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Manager Approval Required
              </span>
              <h2
                id="manager-dialog-title"
                className="font-headline text-[20px] leading-[26px] font-bold text-on-surface text-balance"
              >
                The cinema manager needs confirmation.
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close dialog"
              onClick={onCancel}
              className="cursor-pointer p-1.5 rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <p
            id="manager-dialog-desc"
            className="text-sm leading-[22px] text-on-surface-variant text-pretty"
          >
            He is staring at your{' '}
            <strong className="text-primary tabular-nums">₹{total}</strong> order
            for <strong className="text-on-surface">{movieTitle}</strong> (
            {showtime}) — seats{' '}
            <strong className="text-secondary tabular-nums">
              {selectedSeats.join(', ')}
            </strong>
            . Confirm you won&apos;t smuggle in noisy crinkly snacks.
          </p>

          <footer className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-outline-variant">
            <button
              type="button"
              onClick={onCancel}
              className="cursor-pointer px-4 py-2 rounded-sm bg-surface-container-high text-on-surface border border-outline-variant text-sm font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Reconsider
            </button>
            <button
              ref={confirmRef}
              type="button"
              onClick={onConfirm}
              className="cursor-pointer px-4 py-2 rounded-sm bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.5)] hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Yes, book my ticket
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
