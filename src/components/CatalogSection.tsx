import React, { useMemo, useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { BOX_WEIGHT_LABEL, PRODUCTS, formatInr } from '../data/catalog';
import type { BoxFinish, ProductItem } from '../types/store';
import PulseHeart from './PulseHeart';
import PeekRating from './PeekRating';
import AnimatedContent from './AnimatedContent';

interface CatalogSectionProps {
  onAddToCart: (product: ProductItem) => void;
}

const FINISH_TABS: { id: 'all' | BoxFinish; label: string }[] = [
  { id: 'all', label: 'All 250g Boxes' },
  { id: 'Ivory', label: 'Warm Ivory' },
  { id: 'Emerald', label: 'Botanical Emerald' },
  { id: 'Burgundy', label: 'Deep Burgundy' },
];

const PRODUCT_FAVORITE_COUNTS: Record<string, number> = {
  'box-250g-pistachio-saffron': 316,
  'box-250g-hazelnut-praline': 204,
  'box-250g-orange-dark': 148,
  'box-250g-emerald-reserve': 529,
};

const PRODUCT_RATINGS: Record<string, { score: number; reviews: number }> = {
  'box-250g-pistachio-saffron': { score: 5, reviews: 148 },
  'box-250g-hazelnut-praline': { score: 5, reviews: 96 },
  'box-250g-orange-dark': { score: 4, reviews: 74 },
  'box-250g-emerald-reserve': { score: 5, reviews: 214 },
};

const TASTING_RATING_LABELS = ['Delicate', 'Smooth', 'Rich', 'Exquisite', 'Reserve'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | BoxFinish>('all');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});

  const visibleProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.finish === activeFilter);
  }, [activeFilter]);

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  return (
    <section
      id="catalog"
      className="relative z-10 border-t border-b border-gold/45 bg-ivory py-10 text-cocoa sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <AnimatedContent
          distance={28}
          blur={3}
          duration={0.8}
          threshold={0.1}
          className="flex flex-col justify-between gap-3 border-b border-gold/35 pb-5 sm:gap-4 sm:pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald uppercase">
              Single Signature Format • {BOX_WEIGHT_LABEL}
            </p>
            <h2 className="font-[var(--font-display)] mt-2 text-2xl font-medium text-cocoa sm:text-4xl">
              Curated 250g Gift Boxes
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-cocoa/80">
            Currently handcrafting our quintessential 250g keepsake box format—hand-pitted AlUla
            dates stuffed with nut pralines and single-origin couverture.
          </p>
        </AnimatedContent>

        {/* Finish Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7">
          {FINISH_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-all sm:px-4 sm:py-1.5 ${
                  active
                    ? 'border-emerald bg-emerald text-ivory'
                    : 'border-gold/55 bg-ivory-soft text-cocoa hover:border-emerald/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 250g Product Grid */}
        <AnimatedContent
          key={activeFilter}
          trigger={activeFilter === 'all' ? 'scroll' : 'mount'}
          distance={32}
          duration={0.75}
          stagger={0.07}
          threshold={0.05}
          className="mt-5 grid gap-5 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/55 bg-ivory-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_40px_-24px_rgba(56,35,31,0.4)]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-gold/30 bg-cocoa">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 inline-flex max-w-[calc(100%-5.5rem)] items-center gap-1 truncate rounded-full border border-gold/50 bg-cocoa/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-gold-bright uppercase backdrop-blur-xs">
                        <Sparkles className="h-2.5 w-2.5 shrink-0 text-gold" aria-hidden="true" />
                        <span className="truncate">{product.badge}</span>
                      </span>
                    )}
                    <div className="absolute top-3 right-3 z-10">
                      <PulseHeart
                        count={PRODUCT_FAVORITE_COUNTS[product.id] ?? 120}
                        size={16}
                        corner={999}
                        pillColor="#0B2A1C"
                        likedColor="#EAD196"
                        idleColor="#F5EBDD"
                        textColor="#F5EBDD"
                        label={`Favorite ${product.name}`}
                        className="border border-gold/35 shadow-sm backdrop-blur-sm"
                      />
                    </div>
                    <span className="absolute right-3 bottom-3 rounded-full border border-gold/40 bg-ivory/95 px-2.5 py-0.5 text-[10px] font-semibold text-cocoa">
                      {product.pieceCount}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-[var(--font-display)] text-lg leading-snug font-medium text-cocoa">
                        {product.name}
                      </h3>
                      <span className="shrink-0 text-sm font-semibold text-emerald">
                        {formatInr(product.priceInr)}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-cocoa/70">{product.subtitle}</p>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <PeekRating
                        value={userRatings[product.id] ?? PRODUCT_RATINGS[product.id]?.score ?? 5}
                        count={5}
                        shape="star"
                        labels={TASTING_RATING_LABELS}
                        activeColor="#C89D54"
                        idleColor="rgba(56, 35, 31, 0.22)"
                        tipColor="#0B2A1C"
                        tipTextColor="#EAD196"
                        size={15}
                        lift={4}
                        magnify={1.18}
                        riseDuration={300}
                        popScale={1.28}
                        showTip
                        floatTip
                        allowClear={false}
                        className="peek-rating--compact"
                        ariaLabel={`Rate ${product.name}`}
                        onChange={(next) =>
                          setUserRatings((prev) => ({ ...prev, [product.id]: next }))
                        }
                      />
                      <span className="text-[11px] font-medium text-cocoa/60">
                        {userRatings[product.id]
                          ? `Rated ${userRatings[product.id]}/5`
                          : `(${PRODUCT_RATINGS[product.id]?.reviews ?? 84})`}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {product.flavors.map((flavor) => (
                        <span
                          key={flavor}
                          className="rounded-md border border-gold/35 bg-ivory px-2 py-0.5 text-[10px] text-cocoa/85"
                        >
                          {flavor}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`flex w-full items-center justify-center gap-2 rounded-full border py-3 text-xs font-semibold tracking-[0.14em] uppercase transition-all sm:py-2.5 ${
                      isAdded
                        ? 'border-emerald bg-emerald text-ivory'
                        : 'border-cocoa/80 bg-cocoa text-ivory hover:border-emerald hover:bg-emerald'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold-bright" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5 text-gold" />
                        <span>Add 250g Box</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
};
