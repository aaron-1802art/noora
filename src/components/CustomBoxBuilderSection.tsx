import React, { useState } from 'react';
import { Check, Gift, Sparkles } from 'lucide-react';
import { BOX_WEIGHT_LABEL, CURATED_FLAVORS, CUSTOM_BOX_PRICE_INR, formatInr } from '../data/catalog';
import type { BoxFinish, CartItem } from '../types/store';
import SpecularButton from './SpecularButton';
import AnimatedContent from './AnimatedContent';

interface CustomBoxBuilderSectionProps {
  onAddCustomBox: (item: CartItem) => void;
}

const BOX_FINISHES: {
  finish: BoxFinish;
  label: string;
  image: string;
  swatchClass: string;
}[] = [
  {
    finish: 'Emerald',
    label: 'Botanical Emerald Linen',
    image: '/products/emerald-gift-box.png',
    swatchClass: 'bg-[#124730]',
  },
  {
    finish: 'Burgundy',
    label: 'Signature Burgundy Linen',
    image: '/products/ivory-tray-collection.png',
    swatchClass: 'bg-[#56162B]',
  },
  {
    finish: 'Ivory',
    label: 'Warm Ivory Najdi Sleeve',
    image: '/products/ivory-tray-collection.png',
    swatchClass: 'bg-ivory border border-gold',
  },
];

export const CustomBoxBuilderSection: React.FC<CustomBoxBuilderSectionProps> = ({
  onAddCustomBox,
}) => {
  const [selectedFinish, setSelectedFinish] = useState<BoxFinish>('Emerald');
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([
    CURATED_FLAVORS[0],
    CURATED_FLAVORS[1],
    CURATED_FLAVORS[2],
  ]);
  const [giftNote, setGiftNote] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const activeFinishObj =
    BOX_FINISHES.find((item) => item.finish === selectedFinish) ?? BOX_FINISHES[0];

  const toggleFlavor = (flavor: string) => {
    setSelectedFlavors((prev) =>
      prev.includes(flavor)
        ? prev.length > 1
          ? prev.filter((item) => item !== flavor)
          : prev
        : prev.length < 4
          ? [...prev, flavor]
          : [...prev.slice(1), flavor]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCustomBox({
      id: `bespoke-${selectedFinish.toLowerCase()}-250g-${Date.now()}`,
      name: `Bespoke 250g ${selectedFinish} Box`,
      subtitle: `250g Net Wt. • ${selectedFlavors.length} Selected Fillings`,
      priceInr: CUSTOM_BOX_PRICE_INR,
      quantity: 1,
      image: activeFinishObj.image,
      finish: selectedFinish,
      giftNote: giftNote.trim() || undefined,
    });
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1800);
  };

  return (
    <section
      id="custom-builder"
      className="relative z-10 border-t border-b border-gold/45 bg-ivory py-14 text-cocoa sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent
          distance={28}
          blur={3}
          duration={0.8}
          threshold={0.1}
          className="flex flex-col justify-between gap-4 border-b border-gold/35 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-emerald uppercase">
              Bespoke 250g Gifting Concierge
            </p>
            <h2 className="font-[var(--font-display)] mt-2 text-3xl font-medium text-cocoa sm:text-4xl">
              Build Your Custom 250g Gift Box
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cocoa/80">
            Choose a linen presentation finish, curate up to four fillings for your 250g box, and
            compose a personal note for the keepsake postcard.
          </p>
        </AnimatedContent>

        <AnimatedContent distance={38} duration={0.85} delay={0.08} threshold={0.08}>
          <form
            onSubmit={handleSubmit}
            className="mt-8 grid gap-7 rounded-2xl border border-gold/55 bg-ivory-soft p-5 shadow-sm sm:p-7 lg:grid-cols-12"
          >
            {/* Left Preview Column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-gold/45 bg-cocoa">
                  <img
                    src={activeFinishObj.image}
                    alt={activeFinishObj.label}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute bottom-3 left-3 rounded-full border border-gold/50 bg-ivory/95 px-3 py-1 text-[11px] font-semibold text-cocoa shadow-sm">
                    {BOX_WEIGHT_LABEL} • {selectedFinish} Linen
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-gold/35 bg-ivory p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-emerald uppercase">
                      Single Craft Weight: 250g Net Wt.
                    </span>
                    <span className="rounded-full bg-emerald/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald">
                      Free Cold-Chain Shipping
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-cocoa/75">
                    Hand-packed with {selectedFlavors.length} selected fillings and accompanied by
                    our foil-stamped &lsquo;From Noora&apos;s, with Legacy&rsquo; cotton postcard.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Configuration Controls */}
            <div className="space-y-5 lg:col-span-7">
              {/* 1. Finish */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-cocoa/75 uppercase">
                  1. Select 250g Presentation Finish
                </p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {BOX_FINISHES.map((edition) => {
                    const active = edition.finish === selectedFinish;
                    return (
                      <button
                        key={edition.finish}
                        type="button"
                        onClick={() => setSelectedFinish(edition.finish)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                          active
                            ? 'border-emerald bg-cocoa text-ivory'
                            : 'border-gold/45 bg-ivory text-cocoa hover:border-gold'
                        }`}
                      >
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full ${edition.swatchClass}`}
                        />
                        <span>{edition.finish}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Fillings */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-cocoa/75 uppercase">
                    2. Choose Up to 4 Fillings
                  </p>
                  <span className="text-xs font-semibold text-emerald">
                    {selectedFlavors.length}/4 chosen
                  </span>
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {CURATED_FLAVORS.map((flavor) => {
                    const active = selectedFlavors.includes(flavor);
                    return (
                      <button
                        key={flavor}
                        type="button"
                        onClick={() => toggleFlavor(flavor)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                          active
                            ? 'border-emerald bg-emerald/10 font-semibold text-emerald-deep'
                            : 'border-gold/40 bg-ivory text-cocoa/85 hover:border-gold'
                        }`}
                      >
                        <span>{flavor}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-emerald" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Postcard Note */}
              <div>
                <label
                  htmlFor="custom-postcard-note"
                  className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-cocoa/75 uppercase"
                >
                  <Sparkles className="h-3 w-3 text-emerald" />
                  <span>3. Keepsake Postcard Note (Optional)</span>
                </label>
                <input
                  id="custom-postcard-note"
                  type="text"
                  maxLength={120}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="e.g., Warmest festive wishes from our family to yours"
                  className="mt-2 w-full rounded-xl border border-gold/55 bg-ivory px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa/45 focus:border-emerald focus:outline-none"
                />
              </div>

              {/* Submit Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/30 pt-4">
                <div>
                  <p className="text-[11px] tracking-wider text-cocoa/65 uppercase">
                    250g Custom Box Total
                  </p>
                  <p className="font-[var(--font-display)] text-2xl font-semibold text-emerald">
                    {formatInr(CUSTOM_BOX_PRICE_INR)}
                  </p>
                </div>

                <SpecularButton
                  type="submit"
                  size="md"
                  radius={999}
                  tint={addedSuccess ? '#0E3422' : '#13462E'}
                  tintOpacity={0.96}
                  textColor="#F5EBDD"
                  lineColor="#EAD196"
                  baseColor="#1D6644"
                  intensity={0.95}
                  idleIntensity={0.25}
                  glow={0.55}
                  followMouse
                  proximity={220}
                  className="w-full sm:w-auto"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                  }}
                >
                  {addedSuccess ? (
                    <>
                      <Check className="h-4 w-4 text-[#EAD196]" />
                      <span>Added 250g Box</span>
                    </>
                  ) : (
                    <>
                      <Gift className="h-4 w-4 text-[#EAD196]" />
                      <span>Add 250g Box to Bag</span>
                    </>
                  )}
                </SpecularButton>
              </div>
            </div>
          </form>
        </AnimatedContent>
      </div>
    </section>
  );
};
