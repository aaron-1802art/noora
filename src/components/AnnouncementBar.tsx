import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { PROMO_CODE } from '../data/catalog';

export const AnnouncementBar: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-[#0B2A1C] text-[#EAD196]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-3 py-1.5 text-center text-[10px] font-medium tracking-[0.07em] uppercase sm:gap-x-3 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.12em]">
        <span className="inline-flex items-center gap-1.5 text-[#EAD196]/95">
          <Sparkles className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
          <span className="leading-snug">
            Free Cold-Chain Delivery Above ₹799 • Codes: LEGACY10 &amp; NOORA100
          </span>
        </span>
        <button
          type="button"
          onClick={handleCopyCode}
          aria-label={`Copy promo code ${PROMO_CODE}`}
          className="inline-flex items-center gap-1 rounded-full bg-emerald/70 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-ivory transition-colors hover:bg-emerald sm:py-0.5 sm:tracking-[0.14em]"
        >
          {copied ? (
            <>
              <Check className="h-2.5 w-2.5 text-[#EAD196]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-2.5 w-2.5 text-[#EAD196]" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
