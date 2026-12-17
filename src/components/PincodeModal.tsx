import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, Snowflake, X, XCircle } from 'lucide-react';
import { checkPincodeServiceability } from '../data/catalog';
import type { PincodeServiceability } from '../types/store';

interface PincodeModalProps {
  isOpen: boolean;
  currentPincode: string | null;
  onClose: () => void;
  onSavePincode: (pincode: string) => void;
}

const QUICK_CITIES = [
  { label: 'Mumbai 400001', code: '400001' },
  { label: 'New Delhi 110001', code: '110001' },
  { label: 'Bengaluru 560001', code: '560001' },
  { label: 'Hyderabad 500033', code: '500033' },
];

export const PincodeModal: React.FC<PincodeModalProps> = ({
  isOpen,
  currentPincode,
  onClose,
  onSavePincode,
}) => {
  const [input, setInput] = useState(currentPincode ?? '');
  const [result, setResult] = useState<PincodeServiceability | null>(
    currentPincode ? checkPincodeServiceability(currentPincode) : null
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheck = (pin: string) => {
    const res = checkPincodeServiceability(pin);
    setResult(res);
    if (res.serviceable) {
      onSavePincode(res.pincode);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCheck(input);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Check Cold-Chain Delivery Pincode"
    >
      <div className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-gold/55 bg-ivory p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-cocoa shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pincode modal"
          className="absolute top-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa/70 hover:border-emerald hover:text-emerald sm:top-4 sm:right-4 sm:h-8 sm:w-8"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-emerald uppercase">
          <Snowflake className="h-4 w-4 text-emerald" />
          <span>Insulated Cold-Chain Check</span>
        </div>
        <h2 className="font-[var(--font-display)] mt-2 text-2xl font-medium text-cocoa">
          Verify Delivery Timeline
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-cocoa/75">
          Every box ships in a thermal-lined sleeve with phase-change gel packs so couverture
          tempering arrives crisp across Indian climates.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex gap-2">
          <div className="relative flex-1">
            <MapPin className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-emerald/70" />
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Enter 6-digit PIN"
              className="w-full rounded-full border border-gold/60 bg-ivory-soft py-2.5 pr-4 pl-10 text-base font-medium text-cocoa placeholder:text-cocoa/45 focus:border-emerald focus:outline-none sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-emerald px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-emerald-deep"
          >
            Check
          </button>
        </form>

        {/* Quick Metro Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {QUICK_CITIES.map((city) => (
            <button
              key={city.code}
              type="button"
              onClick={() => {
                setInput(city.code);
                handleCheck(city.code);
              }}
              className="rounded-full border border-gold/40 bg-ivory-soft px-2.5 py-1 text-[11px] font-medium text-cocoa/80 transition-colors hover:border-emerald hover:text-emerald"
            >
              {city.label}
            </button>
          ))}
        </div>

        {/* Serviceability Result */}
        {result && (
          <div
            className={`mt-5 rounded-xl border p-4 text-xs ${
              result.serviceable
                ? 'border-emerald/35 bg-emerald/10 text-cocoa'
                : 'border-burgundy/35 bg-burgundy/10 text-burgundy'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {result.serviceable ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
              )}
              <div>
                <p className="font-semibold">
                  {result.serviceable
                    ? `${result.city}, ${result.state} (${result.pincode}) — Estimated ${result.etaDays}`
                    : 'Invalid or Unserviceable PIN Code'}
                </p>
                <p className="mt-1 text-cocoa/80">{result.coldChainType}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
