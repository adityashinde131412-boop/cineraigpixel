import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface SecurityDialogProps {
  open: boolean;
  seatId: string | null;
  onCancel: () => void;
  onApprove: () => void;
}

export function SecurityDialog({
  open,
  seatId,
  onCancel,
  onApprove,
}: SecurityDialogProps) {
  const approveRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    approveRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open || !seatId) return null;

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
        aria-labelledby="security-dialog-title"
        aria-describedby="security-dialog-desc"
        className="w-full max-w-md rounded-lg bg-surface-container border border-secondary text-on-surface shadow-[0_0_40px_rgba(89,45,162,0.45)] animate-surface-in"
      >
        <div className="p-6 flex flex-col gap-5">
          <header className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                Mandatory First-Seat Protocol
              </span>
              <h2
                id="security-dialog-title"
                className="font-headline text-[20px] leading-[26px] font-bold text-on-surface"
              >
                Cinema security inspection
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close security inspection"
              onClick={onCancel}
              className="cursor-pointer p-1.5 rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <p
            id="security-dialog-desc"
            className="text-sm leading-[22px] text-on-surface-variant text-pretty"
          >
            Scanning seat <strong className="text-on-surface">{seatId}</strong>{' '}
            for contraband nachos, sticky armrests, and suspiciously tall
            people in the row ahead.
          </p>

          <footer className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-outline-variant">
            <button
              type="button"
              onClick={onCancel}
              className="cursor-pointer px-4 py-2 rounded-sm bg-surface-container-high text-on-surface border border-outline-variant text-sm font-semibold hover:bg-surface-container-highest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Never Mind
            </button>
            <button
              ref={approveRef}
              type="button"
              onClick={onApprove}
              className="cursor-pointer px-4 py-2 rounded-sm bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_0_20px_rgba(225,29,72,0.5)] hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Approve seat
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
