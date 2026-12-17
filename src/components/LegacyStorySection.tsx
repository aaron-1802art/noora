import React from 'react';
import { Award, ShieldCheck, Snowflake, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import GlassSurface from './GlassSurface';
import AnimatedContent from './AnimatedContent';

export const LegacyStorySection: React.FC = () => {
  return (
    <section id="legacy-story" className="relative z-10 overflow-hidden py-10 text-ivory sm:py-16">
      {/* Subtle dark emerald edge vignette over the live Silk canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(7,24,16,0.12)_0%,rgba(7,24,16,0.45)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Tactile Warm Ivory Keepsake Postcard */}
          <AnimatedContent
            direction="horizontal"
            reverse={true}
            distance={24}
            duration={0.85}
            threshold={0.12}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg rounded-2xl border border-gold/45 bg-ivory p-5 text-cocoa shadow-[0_30px_65px_-22px_rgba(7,24,16,0.65)] sm:p-9">
              <div className="flex items-center justify-between gap-2 border-b border-gold/30 pb-4 sm:pb-5">
                <BrandLogo variant="burgundy" size="sm" />
                <span className="shrink-0 text-[10px] font-semibold tracking-[0.2em] text-emerald uppercase">
                  AlUla • Mumbai
                </span>
              </div>

              <p className="font-[var(--font-display)] mt-5 text-xl leading-snug italic text-emerald sm:mt-6 sm:text-[1.7rem]">
                &ldquo;From Noora&apos;s, with Legacy&rdquo;
              </p>

              <p className="mt-3 text-sm leading-relaxed text-cocoa/85 sm:mt-4">
                Every 250g tasting box leaves our Kala Ghoda atelier accompanied by this heavy
                cotton keepsake postcard—honoring the sandstone canyons of AlUla where our
                Medjool harvest begins, and the quiet warmth of gifting in India.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gold/30 pt-4 text-xs text-cocoa/75 sm:mt-6">
                <span>100% Pure Cocoa Butter</span>
                <span className="font-semibold text-emerald">Included in Every Box</span>
              </div>
            </div>
          </AnimatedContent>

          {/* Right: Editorial Heritage Narrative */}
          <AnimatedContent
            direction="horizontal"
            distance={24}
            delay={0.08}
            duration={0.85}
            threshold={0.12}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B2A1C]/65 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#EAD196] uppercase backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-[#EAD196]" aria-hidden="true" />
              <span>The AlUla Heritage Story</span>
            </div>

            <h2 className="font-[var(--font-display)] mt-4 text-2xl leading-tight font-medium text-ivory sm:mt-5 sm:text-4xl lg:text-[2.65rem]">
              Sun-Cured in Oasis Groves, Tempered by Hand in India
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ivory/85 sm:mt-5 sm:text-base">
              We source single-harvest Medjool and Khudri dates from heritage Saudi oasis farms,
              hand-pit each fruit, stuff it with stone-ground Iranian pistachio praline, Kashmiri
              saffron, or roasted Piedmont hazelnut, and enrobe it in small-batch Belgian couverture.
            </p>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              {[
                {
                  icon: Snowflake,
                  title: '14°C–18°C Transit',
                  copy: 'Insulated thermal sleeves with phase-change gel packs.',
                },
                {
                  icon: Award,
                  title: 'Zero Palm Oil',
                  copy: 'Pure cocoa butter couverture tempered for crisp snap.',
                },
                {
                  icon: ShieldCheck,
                  title: 'FSSAI Certified',
                  copy: 'Small-batch Mumbai atelier, zero artificial preservatives.',
                },
              ].map((spec) => {
                const Icon = spec.icon;
                return (
                  <GlassSurface
                    key={spec.title}
                    width="100%"
                    height="auto"
                    borderRadius={16}
                    distortionScale={-120}
                    displace={0.3}
                    backgroundOpacity={0.08}
                  >
                    <div className="flex w-full items-start gap-3 p-2.5 text-left sm:block sm:p-2">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD196] sm:mt-0" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-ivory sm:mt-2.5">{spec.title}</p>
                        <p className="mt-1 text-[11px] leading-snug text-ivory/80">{spec.copy}</p>
                      </div>
                    </div>
                  </GlassSurface>
                );
              })}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
