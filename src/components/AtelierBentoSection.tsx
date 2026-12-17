import React from 'react';
import { Award, Gift, ShieldCheck, Snowflake, Sparkles, Sun } from 'lucide-react';
import MagicBento, { type MagicBentoItem } from './MagicBento';
import ShinyText from './ShinyText';
import AnimatedContent from './AnimatedContent';

interface AtelierBentoSectionProps {
  onOpenPincode: () => void;
}

export const AtelierBentoSection: React.FC<AtelierBentoSectionProps> = ({
  onOpenPincode,
}) => {
  const items: MagicBentoItem[] = [
    {
      id: 'alula-harvest',
      label: '01 • Provenance',
      title: 'Handpicked AlUla Medjool & Khudri Dates',
      description:
        'Single-harvest Arabian dates gently pitted by hand and paired with roasted Iranian pistachios and Kashmiri saffron.',
      icon: <Sun className="h-4 w-4 text-[#EAD196]" />,
      image: '/products/ivory-tray-collection.png',
      colSpan: 2,
      rowSpan: 2,
    },
    {
      id: 'cold-chain',
      label: '02 • Insulated Logistics',
      title: '14°C–18°C Cold-Chain India',
      description: 'Phase-change gel packs protect couverture snap across Indian metros. Check your PIN.',
      icon: <Snowflake className="h-4 w-4 text-[#EAD196]" />,
      onClick: onOpenPincode,
      visual: (
        <div className="flex flex-col gap-2 rounded-xl bg-[#071D13]/70 p-3 text-xs text-ivory">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.16em] text-[#EAD196] uppercase">
              Thermal Target
            </span>
            <span className="font-semibold text-ivory">14°C – 18°C</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ivory/15">
            <div className="h-full w-4/5 rounded-full bg-[#EAD196]" />
          </div>
          <span className="text-[11px] text-ivory/75">24–48h metro express dispatch</span>
        </div>
      ),
    },
    {
      id: 'couverture-craft',
      label: '03 • Mumbai Atelier',
      title: 'Pure Cocoa Butter Couverture',
      description: 'Small-batch tempered 55% & 72% Belgian dark, milk, and blonde couverture.',
      icon: <Sparkles className="h-4 w-4 text-[#EAD196]" />,
      visual: (
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
          {[
            { pct: '72%', label: 'Dark' },
            { pct: '55%', label: 'Velvet' },
            { pct: '0%', label: 'Palm Oil' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg bg-[#071D13]/70 px-2 py-2">
              <span className="font-[var(--font-display)] block text-sm font-semibold text-[#EAD196]">
                {stat.pct}
              </span>
              <span className="text-ivory/75">{stat.label}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'royal-presentation',
      label: '04 • Bespoke Gifting',
      title: 'Botanical Emerald & Warm Ivory Keepsake Boxes',
      description:
        'Textured keepsake drawers stamped with brushed champagne-gold calligraphy. Build yours below.',
      icon: <Gift className="h-4 w-4 text-[#EAD196]" />,
      image: '/products/emerald-gift-box.png',
      colSpan: 2,
      rowSpan: 1,
      href: '#custom-builder',
    },
    {
      id: 'keepsake-postcard',
      label: '05 • Keepsake Note',
      title: "'From Noora's, with Legacy'",
      description:
        'Every box includes our cotton-stock keepsake postcard personalized with your message.',
      icon: <Award className="h-4 w-4 text-[#EAD196]" />,
      href: '#custom-builder',
    },
    {
      id: 'fssai-purity',
      label: '06 • Certified Purity',
      title: 'FSSAI Certified & Zero Preservatives',
      description: 'Crafted fresh to order in Kala Ghoda, Fort, Mumbai (Lic. 11526034000892).',
      icon: <ShieldCheck className="h-4 w-4 text-[#EAD196]" />,
    },
  ];

  return (
    <section id="atelier-craft" className="relative z-10 overflow-hidden py-20 text-ivory sm:py-24">
      {/* Subtle dark emerald edge vignette over the live Silk canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(7,24,16,0.1)_0%,rgba(7,24,16,0.45)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent
          distance={32}
          blur={3}
          duration={0.85}
          threshold={0.1}
          className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase">
              <ShinyText
                text="House Standards • AlUla to Mumbai"
                color="#EAD196"
                shineColor="#FAF4EB"
                speed={2.4}
                shineWidth={42}
                softness={0.85}
                trigger="view"
              />
            </p>
            <h2 className="font-[var(--font-display)] mt-2.5 text-3xl font-medium text-ivory sm:text-4xl">
              The Atelier &amp; Cold-Chain Promise
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/80">
            Hover or tap any pillar to explore how we preserve oasis tenderness, couverture temper,
            and ceremonial presentation from our kitchen to your doorstep.
          </p>
        </AnimatedContent>

        <AnimatedContent distance={38} delay={0.08} duration={0.85} threshold={0.08} className="mt-10">
          <MagicBento
            items={items}
            columns={4}
            rowHeight={205}
            gap={14}
            radius={20}
            theme="dark"
            glowColor="#EAD196"
            enableBorderGlow={true}
            enableSpotlight={true}
            spotlightRadius={300}
            enableStars={false}
            clickEffect={true}
            textAutoHide={false}
            style={
              {
                '--mb-surface':
                  'linear-gradient(165deg, rgba(18, 71, 48, 0.88) 0%, rgba(11, 42, 28, 0.94) 100%)',
                '--mb-edge': 'rgba(234, 209, 150, 0.16)',
                '--mb-highlight': 'rgba(245, 235, 221, 0.08)',
                '--mb-shadow': '0 24px 48px -26px rgba(7, 24, 16, 0.72)',
                '--mb-ink': '#F5EBDD',
                '--mb-muted': 'rgba(245, 235, 221, 0.78)',
                '--mb-focus': 'rgba(234, 209, 150, 0.65)',
              } as React.CSSProperties
            }
          />
        </AnimatedContent>
      </div>
    </section>
  );
};
