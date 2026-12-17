import React from 'react';
import { Award, ShieldCheck, Snowflake } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import AnimatedContent from './AnimatedContent';

interface FooterProps {
  onOpenPincode: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPincode }) => {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-ivory/15 text-ivory">
      {/* Subtle dark emerald edge vignette over the live Silk canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(7,24,16,0.22)_0%,rgba(7,24,16,0.58)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <AnimatedContent
          distance={32}
          stagger={0.1}
          duration={0.8}
          threshold={0.04}
          className="grid gap-12 lg:grid-cols-12"
        >
          {/* Brand Story Snippet */}
          <div className="lg:col-span-5">
            <BrandLogo variant="gold" size="md" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/80">
              Born from the oasis heritage of AlUla and crafted in small batches in India,{' '}
              <span className="font-[var(--font-display)] italic text-[#EAD196]">
                noora&apos;s
              </span>{' '}
              pairs hand-sorted Arabian dates with roasted nut pralines and single-origin
              couverture chocolate.
            </p>

            {/* FSSAI & Cold-Chain Guarantee Badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#0B2A1C]/75 px-3.5 py-2 text-xs backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#EAD196]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-ivory uppercase">
                    FSSAI Certified
                  </p>
                  <p className="text-[11px] text-ivory/75">Lic. No. 11526034000892</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl bg-[#0B2A1C]/75 px-3.5 py-2 text-xs backdrop-blur-sm">
                <Snowflake className="h-4 w-4 shrink-0 text-[#EAD196]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-ivory uppercase">
                    Cold-Chain Guarantee
                  </p>
                  <p className="text-[11px] text-ivory/75">14°C–18°C Insulated Transit</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#EAD196] uppercase">
                Collections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                <li>
                  <a href="#catalog" className="transition-colors hover:text-[#EAD196]">
                    250g Gift Boxes
                  </a>
                </li>
                <li>
                  <a href="#custom-builder" className="transition-colors hover:text-[#EAD196]">
                    Custom 250g Box Builder
                  </a>
                </li>
                <li>
                  <a href="#legacy-story" className="transition-colors hover:text-[#EAD196]">
                    AlUla Heritage Story
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#EAD196] uppercase">
                Delivery &amp; Care
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                <li>
                  <button
                    type="button"
                    onClick={onOpenPincode}
                    className="transition-colors hover:text-[#EAD196]"
                  >
                    Pincode Serviceability
                  </button>
                </li>
                <li>
                  <a href="#legacy-story" className="transition-colors hover:text-[#EAD196]">
                    AlUla Legacy Story
                  </a>
                </li>
                <li>
                  <span className="text-ivory/70">100% Pure Cocoa Butter</span>
                </li>
                <li>
                  <span className="text-ivory/70">Zero Preservatives</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#EAD196] uppercase">
                Atelier India
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                Kala Ghoda Tasting Studio,
                <br />
                Fort, Mumbai 400001
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#EAD196]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>concierge@nooras.in</span>
              </p>
            </div>
          </div>
        </AnimatedContent>

        {/* Bottom Copyright Row */}
        <AnimatedContent
          distance={20}
          delay={0.12}
          duration={0.7}
          threshold={0.02}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/70 sm:flex-row"
        >
          <p>
            &copy; {new Date().getFullYear()} Noora&apos;s Confectionery India. All rights reserved.
          </p>
          <p className="text-[10px] tracking-wider text-[#EAD196]/85 uppercase">
            AlUla Heritage • Handcrafted in India
          </p>
        </AnimatedContent>
      </div>
    </footer>
  );
};
