import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Check, Minus, Plus, ShoppingBag, Snowflake, Sparkles, Tag, Trash2, X } from 'lucide-react';
import { FREE_COLD_CHAIN_THRESHOLD_INR, formatInr } from '../data/catalog';
import type { CartItem } from '../types/store';
import DepotOrderButton from '@/components/ui/depot-order-button';

interface CouponDef {
  code: string;
  badge: string;
  description: string;
  minSubtotal: number;
  computeDiscount: (subtotal: number) => number;
}

const AVAILABLE_COUPONS: CouponDef[] = [
  {
    code: 'LEGACY10',
    badge: '10% OFF',
    description: '10% off your handcrafted 250g box',
    minSubtotal: 0,
    computeDiscount: (subtotal) => Math.round(subtotal * 0.1),
  },
  {
    code: 'NOORA100',
    badge: '₹100 OFF',
    description: 'Flat ₹100 off orders ₹799+',
    minSubtotal: 799,
    computeDiscount: () => 100,
  },
  {
    code: 'FIRSTBOX',
    badge: '₹75 OFF',
    description: 'Flat ₹75 off your first order',
    minSubtotal: 0,
    computeDiscount: () => 75,
  },
];

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

const PRELAYER_COLORS = ['#0B2A1C', '#C89D54'];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeIconRef = useRef<HTMLSpanElement>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasInitializedRef = useRef(false);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const appliedCoupon = AVAILABLE_COUPONS.find((c) => c.code === appliedCode) ?? null;
  const discountInr =
    appliedCoupon && subtotal >= appliedCoupon.minSubtotal
      ? Math.min(subtotal, appliedCoupon.computeDiscount(subtotal))
      : 0;
  const finalTotal = Math.max(0, subtotal - discountInr);
  const remainingForFreeShipping = Math.max(0, FREE_COLD_CHAIN_THRESHOLD_INR - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_COLD_CHAIN_THRESHOLD_INR) * 100);

  const applyCouponCode = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setCouponFeedback('Enter a coupon code or tap one below.');
      return;
    }
    const found = AVAILABLE_COUPONS.find((c) => c.code === normalized);
    if (!found) {
      setCouponFeedback(`"${normalized}" is not valid. Try LEGACY10, NOORA100, or FIRSTBOX.`);
      return;
    }
    if (subtotal < found.minSubtotal) {
      setCouponFeedback(
        `Add ${formatInr(found.minSubtotal - subtotal)} more to unlock ${found.code}.`
      );
      return;
    }
    setAppliedCode(found.code);
    setCouponInput(found.code);
    setCouponFeedback(null);
  };

  const removeCoupon = () => {
    setAppliedCode(null);
    setCouponInput('');
    setCouponFeedback(null);
  };

  // Set initial offscreen position cleanly before paint
  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const preContainer = preLayersRef.current;
    if (!root || !panel || !backdrop) return;

    const ctx = gsap.context(() => {
      const preLayers = preContainer
        ? Array.from(preContainer.querySelectorAll<HTMLElement>('.bag-prelayer'))
        : [];
      gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' });
      gsap.set(backdrop, { opacity: 0 });
      gsap.set([...preLayers, panel], { xPercent: 100, opacity: 1 });
      if (closeIconRef.current) {
        gsap.set(closeIconRef.current, { rotate: 0, transformOrigin: '50% 50%' });
      }
      hasInitializedRef.current = true;
    }, rootRef);

    return () => {
      openTlRef.current?.kill();
      closeTlRef.current?.kill();
      ctx.revert();
    };
  }, []);

  // GSAP staggered open & close choreography modeled after StaggeredMenu
  useEffect(() => {
    if (!hasInitializedRef.current) return;
    const root = rootRef.current;
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const preContainer = preLayersRef.current;
    if (!root || !panel || !backdrop) return;

    const preLayers = preContainer
      ? Array.from(preContainer.querySelectorAll<HTMLElement>('.bag-prelayer'))
      : [];
    const staggerEls = Array.from(panel.querySelectorAll<HTMLElement>('.bag-stagger-reveal'));
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    openTlRef.current?.kill();
    closeTlRef.current?.kill();

    if (isOpen) {
      gsap.set(root, { visibility: 'visible', pointerEvents: 'auto' });

      if (reduceMotion) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set([...preLayers, panel], { xPercent: 0 });
        gsap.set(staggerEls, { yPercent: 0, y: 0, rotate: 0, opacity: 1 });
        return;
      }

      if (staggerEls.length) {
        gsap.set(staggerEls, { y: 28, rotate: 1.5, opacity: 0 });
      }

      const tl = gsap.timeline();

      tl.to(backdrop, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0);

      preLayers.forEach((layer, idx) => {
        tl.fromTo(
          layer,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.5, ease: 'power4.out' },
          idx * 0.07
        );
      });

      const lastLayerTime = preLayers.length ? (preLayers.length - 1) * 0.07 : 0;
      const panelInsertTime = lastLayerTime + (preLayers.length ? 0.08 : 0);
      const panelDuration = 0.65;

      tl.fromTo(
        panel,
        { xPercent: 100 },
        { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
        panelInsertTime
      );

      if (closeIconRef.current) {
        tl.fromTo(
          closeIconRef.current,
          { rotate: -135, opacity: 0.4 },
          { rotate: 0, opacity: 1, duration: 0.7, ease: 'power4.out' },
          panelInsertTime + 0.1
        );
      }

      if (staggerEls.length) {
        const itemsStart = panelInsertTime + panelDuration * 0.18;
        tl.to(
          staggerEls,
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power4.out',
            stagger: { each: 0.075, from: 'start' },
            clearProps: 'transform,opacity',
          },
          itemsStart
        );
      }

      openTlRef.current = tl;
    } else {
      if (reduceMotion) {
        gsap.set(backdrop, { opacity: 0 });
        gsap.set([...preLayers, panel], { xPercent: 100 });
        gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' });
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' });
          if (staggerEls.length) {
            gsap.set(staggerEls, { y: 28, rotate: 1.5, opacity: 0 });
          }
        },
      });

      if (closeIconRef.current) {
        tl.to(
          closeIconRef.current,
          { rotate: 90, duration: 0.24, ease: 'power2.in' },
          0
        );
      }

      tl.to(backdrop, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0);
      tl.to(
        [panel, ...preLayers.slice().reverse()],
        {
          xPercent: 100,
          duration: 0.36,
          ease: 'power3.in',
          stagger: 0.04,
        },
        0
      );

      closeTlRef.current = tl;
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Shopping Bag"
    >
      {/* Dimmed emerald-tinted backdrop */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-[#071810]/60 backdrop-blur-sm"
      />

      {/* Staggered emerald & champagne gold prelayers */}
      <div
        ref={preLayersRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-10 w-full max-w-md"
      >
        {PRELAYER_COLORS.map((color) => (
          <div
            key={color}
            className="bag-prelayer absolute inset-0"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* Main Warm Ivory Tasting Bag Panel */}
      <aside
        ref={panelRef}
        className="fixed inset-y-0 right-0 z-20 flex h-[100dvh] w-full max-w-md flex-col overflow-y-auto border-l border-gold/40 bg-ivory text-cocoa shadow-2xl"
      >
        {/* Header */}
        <div className="bag-stagger-reveal shrink-0 flex items-center justify-between border-b border-gold/30 px-4 py-3.5 sm:px-6 sm:py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-emerald" aria-hidden="true" />
            <h2 className="font-[var(--font-display)] text-xl font-medium">Your Tasting Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors hover:border-emerald hover:text-emerald"
          >
            <span ref={closeIconRef} className="inline-flex items-center justify-center">
              <X className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Cold-chain delivery progress */}
        <div className="bag-stagger-reveal shrink-0 border-b border-gold/25 bg-ivory-soft px-4 py-2.5 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-cocoa">
            <Snowflake className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
            {remainingForFreeShipping === 0 ? (
              <span className="font-semibold text-emerald">
                Complimentary Insulated Cold-Chain Delivery unlocked!
              </span>
            ) : (
              <span>
                Add <strong className="text-emerald">{formatInr(remainingForFreeShipping)}</strong>{' '}
                more for free insulated cold-chain delivery
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cocoa/10">
            <div
              className="h-full rounded-full bg-emerald transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <div className="bag-stagger-reveal flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-emerald/10 text-emerald">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="font-[var(--font-display)] mt-4 text-xl text-cocoa">
                Your tasting bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-cocoa/70">
                Explore our handcrafted 250g Arabian date gift boxes and signature finishes.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="bag-stagger-reveal flex gap-3 rounded-xl border border-gold/35 bg-ivory-soft p-3 sm:gap-4 sm:p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-lg border border-gold/25 object-cover sm:h-20 sm:w-20"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-[var(--font-display)] text-base leading-tight font-medium text-cocoa">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-cocoa/70">{item.subtitle}</p>
                        {item.giftNote && (
                          <p className="mt-1 text-[11px] text-emerald italic">
                            Postcard: &ldquo;{item.giftNote}&rdquo;
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="-mt-1 -mr-1.5 rounded-full p-1.5 text-cocoa/45 transition-colors hover:text-emerald"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-gold/50 bg-ivory">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="px-3 py-2 text-cocoa hover:text-emerald sm:px-2.5 sm:py-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="px-3 py-2 text-cocoa hover:text-emerald sm:px-2.5 sm:py-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-emerald">
                        {formatInr(item.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary & Coupons */}
        {items.length > 0 && (
          <div className="bag-stagger-reveal shrink-0 border-t border-gold/30 bg-ivory-soft px-4 py-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4">
            {/* Coupons Section */}
            <div className="mb-3.5 rounded-xl border border-gold/35 bg-ivory p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-emerald uppercase">
                  <Tag className="h-3 w-3 text-gold" aria-hidden="true" />
                  <span>Apply Coupon</span>
                </span>
                {appliedCoupon && discountInr > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald/10 px-2 py-0.5 text-[10px] font-semibold text-emerald">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{appliedCoupon.code} applied</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      aria-label={`Remove coupon ${appliedCoupon.code}`}
                      className="ml-0.5 rounded-full p-0.5 hover:bg-emerald/15"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </span>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  applyCouponCode(couponInput);
                }}
                className="mt-2 flex gap-2"
              >
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponFeedback) setCouponFeedback(null);
                  }}
                  placeholder="Enter code (e.g. LEGACY10)"
                  aria-label="Coupon code"
                  className="min-w-0 flex-1 rounded-lg border border-gold/45 bg-ivory-soft px-2.5 py-2 text-base font-medium tracking-wider text-cocoa uppercase placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-cocoa/45 focus:border-emerald focus:outline-none sm:py-1.5 sm:text-xs"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-cocoa px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-emerald"
                >
                  Apply
                </button>
              </form>

              {couponFeedback && (
                <p className="mt-1.5 text-[11px] text-burgundy">{couponFeedback}</p>
              )}

              {/* Quick-tap available coupons */}
              <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {AVAILABLE_COUPONS.map((coupon) => {
                  const isApplied = appliedCode === coupon.code && discountInr > 0;
                  const unlocked = subtotal >= coupon.minSubtotal;
                  return (
                    <button
                      key={coupon.code}
                      type="button"
                      onClick={() =>
                        isApplied ? removeCoupon() : applyCouponCode(coupon.code)
                      }
                      title={coupon.description}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition-all ${
                        isApplied
                          ? 'border-emerald bg-emerald text-ivory'
                          : unlocked
                            ? 'border-gold/55 bg-gold/15 text-cocoa hover:border-emerald hover:bg-emerald/10'
                            : 'border-cocoa/15 bg-ivory-soft text-cocoa/45'
                      }`}
                    >
                      <span className="tracking-wider">{coupon.code}</span>
                      <span className="opacity-75">• {coupon.badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pricing Totals */}
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-cocoa/75">
                <span>Subtotal</span>
                <span>{formatInr(subtotal)}</span>
              </div>
              {discountInr > 0 && appliedCoupon && (
                <div className="flex items-center justify-between font-medium text-emerald">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>−{formatInr(discountInr)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-1">
                <span className="text-sm font-medium text-cocoa/85">Total (incl. GST)</span>
                <span className="font-[var(--font-display)] text-2xl font-semibold text-emerald">
                  {formatInr(finalTotal)}
                </span>
              </div>
            </div>

            <div className="mt-3.5">
              <DepotOrderButton
                label="Place Cold-Chain Order"
                doneLabel="Cold-Chain Order Placed"
                doneMessage={`Order placed for ${formatInr(finalTotal)}. Dispatching in insulated 14°C–18°C cold-chain transit.`}
                vanMark="NOORA"
              />
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
