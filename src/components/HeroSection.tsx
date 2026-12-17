import React, { useState } from 'react';
import { ArrowRight, Check, Gift, Plus, Sparkles } from 'lucide-react';
import { formatInr } from '../data/catalog';
import type { CartItem } from '../types/store';
import FluidGlass from './FluidGlass';
import GlassSurface from './GlassSurface';
import ShinyText from './ShinyText';
import SpecularButton from './SpecularButton';
import AnimatedContent from './AnimatedContent';

interface HeroSectionProps {
  onAddTastingBox: (item: CartItem) => void;
}

interface HeroFlavor {
  id: string;
  label: string;
  lensLabel: string;
  priceInr: number;
  packSubtitle: string;
  tastingNotes: string;
  image: string;
}

const HERO_FLAVORS: HeroFlavor[] = [
  {
    id: 'box-250g-pistachio-saffron',
    label: 'Pistachio & Saffron',
    lensLabel: 'Pistachio Praline & Kashmiri Saffron',
    priceInr: 699,
    packSubtitle: '250g Signature Gift Box',
    tastingNotes: '250g Box • Roasted Iranian Pistachio Praline • Kashmiri Saffron',
    image: '/products/ivory-tray-collection.png',
  },
  {
    id: 'box-250g-hazelnut-praline',
    label: 'Hazelnut Praline',
    lensLabel: 'Piedmont Hazelnut Gianduja Core',
    priceInr: 749,
    packSubtitle: '250g Reserve Gianduja Box',
    tastingNotes: '250g Box • Piedmont Hazelnut Gianduja • Feuilletine Crunch',
    image: '/products/ivory-tray-collection.png',
  },
  {
    id: 'box-250g-emerald-reserve',
    label: 'Royal 250g Assortment',
    lensLabel: 'Royal Botanical 250g Selection',
    priceInr: 899,
    packSubtitle: '250g Collector Emerald Box',
    tastingNotes: '250g Box • 24K Gold Pistachio • Saffron Rose • 72% Dark',
    image: '/products/emerald-gift-box.png',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onAddTastingBox }) => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [selectedFlavorId, setSelectedFlavorId] = useState<string>(HERO_FLAVORS[0].id);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeFlavor =
    HERO_FLAVORS.find((flavor) => flavor.id === selectedFlavorId) ?? HERO_FLAVORS[0];

  const handleQuickAddFlavor = () => {
    onAddTastingBox({
      id: activeFlavor.id,
      name: activeFlavor.label,
      subtitle: activeFlavor.packSubtitle,
      priceInr: activeFlavor.priceInr,
      quantity: 1,
      image: activeFlavor.image,
      finish: 'Emerald',
    });
    setJustAddedId(activeFlavor.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === activeFlavor.id ? null : prev));
    }, 1500);
  };

  const isAdded = justAddedId === activeFlavor.id;

  return (
    <section id="hero" className="relative flex min-h-[calc(100svh-6.5rem)] flex-col justify-between overflow-hidden">
      {/* Subtle dark emerald radial vignette so ivory & gold text stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_48%,rgba(7,24,16,0.06)_0%,rgba(7,24,16,0.24)_56%,rgba(7,24,16,0.44)_100%)]"
      />

      {/* Symmetrical Minimal Centered Hero Stack */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-between px-4 pt-5 pb-7 sm:px-10 sm:pt-8 sm:pb-10">
        {/* Top Editorial Header */}
        <AnimatedContent
          trigger="mount"
          distance={28}
          blur={4}
          duration={0.85}
          stagger={0.09}
          className="flex flex-col items-center text-center"
        >
          <p className="text-[10px] font-semibold tracking-[0.26em] text-[#EAD196] uppercase sm:text-[11px]">
            <ShinyText
              text="ALULA HERITAGE • HANDCRAFTED IN INDIA"
              color="#EAD196"
              shineColor="#FAF4EB"
              speed={2.2}
              shineWidth={42}
              softness={0.85}
              trigger="hover"
              followPointer
            />
          </p>

          <h1 className="font-[var(--font-display)] mt-3 max-w-4xl text-[1.85rem] leading-[1.1] font-medium tracking-[-0.015em] text-ivory drop-shadow-[0_6px_22px_rgba(7,24,16,0.45)] sm:mt-3.5 sm:text-5xl lg:text-[3.65rem]">
            Handpicked Arabian Dates, Enrobed in{' '}
            <ShinyText
              text="Couverture"
              color="#EAD196"
              shineColor="#FAF4EB"
              speed={3.2}
              delay={1.6}
              shineWidth={44}
              softness={0.85}
              glow={0.14}
              trigger="loop"
              className="italic"
            />
          </h1>
        </AnimatedContent>

        {/* Centerpiece Interactive FluidGlass Cutaway Date */}
        <div className="my-2 flex flex-col items-center sm:my-4">
          <div
            onPointerEnter={() => setHasInteracted(true)}
            onPointerDown={() => setHasInteracted(true)}
            role="img"
            aria-label="Interactive chocolate-enrobed Arabian date with liquid glass lens revealing pistachio and saffron filling"
            className="animate-hero-levitate relative aspect-square w-[min(70vw,255px)] cursor-crosshair touch-pan-y select-none sm:w-[340px] lg:w-[375px]"
          >
            {/* Subtle soft ambient glow behind centered date */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full bg-[#EAD196]/10 blur-3xl"
            />

            <FluidGlass
              text=""
              src="/hero/date-outer.png"
              lensSrc="/hero/date-filling.png"
              fit="contain"
              background="transparent"
              shape="lens"
              shapes={['lens', 'blob', 'diamond']}
              size={145}
              refraction={0.82}
              dispersion={0.2}
              reflection={0.85}
              color="#C89D54"
              tint={0.05}
              shadow={0.28}
              elevation={0.32}
              smoothness={0.62}
              wobble={0.3}
              interaction="follow"
              morphOnClick={true}
              idle={false}
              hoverOnly={true}
              className="drop-shadow-[0_28px_38px_rgba(7,24,16,0.68)]"
            />
          </div>

          {/* Calm Helper Hint that gently fades out once hovered */}
          <div
            className={`mt-1 inline-flex items-center gap-2 rounded-full bg-[#0B2A1C]/50 px-3.5 py-1.5 text-center text-[10px] font-medium tracking-[0.14em] text-[#EAD196] uppercase backdrop-blur-sm transition-opacity duration-1000 sm:px-4 sm:tracking-[0.18em] ${
              hasInteracted ? 'pointer-events-none opacity-0' : 'animate-calm-breath opacity-100'
            }`}
          >
            <Sparkles className="h-3 w-3 shrink-0 text-[#EAD196]" aria-hidden="true" />
            <span className="hidden sm:inline">HOVER ACROSS THE DATE TO REVEAL THE FILLING</span>
            <span className="sm:hidden">TAP THE DATE TO REVEAL THE FILLING</span>
          </div>
        </div>

        {/* Clean Minimal Bottom Hero Bar */}
        <AnimatedContent
          trigger="mount"
          distance={26}
          delay={0.18}
          duration={0.85}
          stagger={0.08}
          className="flex w-full max-w-3xl flex-col items-center gap-3.5"
        >
          {/* Flavor Switcher Pills */}
          <div
            role="tablist"
            aria-label="Select date filling flavor"
            className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl bg-[#0B2A1C]/55 p-1.5 backdrop-blur-md sm:gap-1.5 sm:rounded-full"
          >
            {HERO_FLAVORS.map((flavor) => {
              const selected = flavor.id === activeFlavor.id;
              return (
                <button
                  key={flavor.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedFlavorId(flavor.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all sm:px-3.5 ${
                    selected
                      ? 'bg-[#EAD196] font-semibold text-cocoa shadow-sm'
                      : 'text-ivory/85 hover:bg-ivory/10 hover:text-ivory'
                  }`}
                >
                  {flavor.label}
                </button>
              );
            })}
          </div>

          {/* Refracting GlassSurface Tasting Notes + Price + Quick Add Pill */}
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={26}
            distortionScale={-140}
            displace={0.4}
            blur={10}
            backgroundOpacity={0.08}
            redOffset={0}
            greenOffset={8}
            blueOffset={16}
            className="max-w-2xl"
          >
            <div className="flex flex-col items-center justify-center gap-2 px-2 py-1 text-center sm:flex-row sm:flex-wrap sm:gap-3 sm:px-4">
              <span className="text-[11px] leading-snug text-ivory/90 sm:text-xs">
                {activeFlavor.tastingNotes}
              </span>
              <span className="hidden h-3.5 w-px bg-ivory/25 sm:inline-block" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <span className="font-[var(--font-display)] text-base font-semibold text-[#EAD196]">
                  {formatInr(activeFlavor.priceInr)}
                </span>
                <button
                  type="button"
                  onClick={handleQuickAddFlavor}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-all sm:py-1 ${
                    isAdded
                      ? 'bg-emerald text-ivory'
                      : 'bg-ivory text-cocoa hover:bg-[#EAD196]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3 w-3 text-[#EAD196]" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" />
                      <span>Add 250g Box</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </GlassSurface>

          {/* Primary & Soft Specular Glass CTAs */}
          <div className="flex w-full flex-col items-stretch justify-center gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
            <SpecularButton
              size="md"
              radius={999}
              tint="#EAD196"
              tintOpacity={0.94}
              textColor="#38231F"
              lineColor="#FAF4EB"
              baseColor="#C89D54"
              intensity={0.95}
              idleIntensity={0.28}
              shineSize={12}
              shineFade={36}
              thickness={1.2}
              glow={0.55}
              followMouse
              proximity={220}
              className="w-full sm:w-auto"
              onClick={() =>
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
              }
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SpecularButton>

            <SpecularButton
              size="md"
              radius={999}
              tint="#0B2A1C"
              tintOpacity={0.52}
              blur={10}
              textColor="#F5EBDD"
              lineColor="#EAD196"
              baseColor="#1C5C3E"
              intensity={0.9}
              idleIntensity={0.25}
              shineSize={10}
              shineFade={34}
              thickness={1.1}
              glow={0.5}
              followMouse
              proximity={220}
              className="w-full sm:w-auto"
              onClick={() =>
                document.getElementById('custom-builder')?.scrollIntoView({ behavior: 'smooth' })
              }
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              <Gift className="h-4 w-4 text-[#EAD196]" aria-hidden="true" />
              <span>Build Your Gift Box</span>
            </SpecularButton>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
