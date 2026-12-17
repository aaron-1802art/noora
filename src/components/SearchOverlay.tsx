import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { PRODUCTS, formatInr } from '../data/catalog';
import type { ProductItem } from '../types/store';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.flavors.some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-cocoa/80 px-3 pt-4 backdrop-blur-sm sm:px-4 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search noora's collection"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gold/50 bg-ivory text-cocoa shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-gold/30 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <Search className="h-4 w-4 text-emerald" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saffron, pistachio, 250g emerald box..."
            className="flex-1 bg-transparent text-base text-cocoa placeholder:text-cocoa/45 focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa/70 hover:border-emerald hover:text-emerald sm:h-8 sm:w-8"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75dvh] overflow-y-auto p-4 sm:max-h-[60vh] sm:p-5">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-cocoa/65">
              No assortments matched &ldquo;{query}&rdquo;. Try &ldquo;Saffron&rdquo;,
              &ldquo;Emerald&rdquo;, or &ldquo;Ivory&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-gold/25">
              {filtered.map((product) => (
                <li
                  key={product.id}
                  className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-14 w-14 shrink-0 rounded-lg border border-gold/30 object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="font-[var(--font-display)] text-base font-medium text-cocoa">
                        {product.name}
                      </h3>
                      <p className="text-xs text-cocoa/70">{product.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className="text-sm font-semibold text-emerald">
                      {formatInr(product.priceInr)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-cocoa px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-emerald"
                    >
                      <Plus className="h-3 w-3 text-gold" />
                      <span>Add</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
