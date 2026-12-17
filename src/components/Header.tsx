import React, { useState } from 'react';
import { MapPin, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  cartCount: number;
  selectedPincode: string | null;
  onOpenSearch: () => void;
  onOpenPincode: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop 250g Boxes', href: '#catalog' },
  { label: 'Heritage Story', href: '#legacy-story' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  selectedPincode,
  onOpenSearch,
  onOpenPincode,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ivory/10 bg-[#124730]/85 backdrop-blur-md transition-colors">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:h-18 sm:gap-4 sm:px-6 lg:px-8">
        {/* Left Slot: Mobile Menu Trigger + Desktop Nav */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 hover:text-[#EAD196] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-1 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-ivory/90 uppercase transition-colors hover:text-[#EAD196]"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#EAD196]/80 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
        </div>

        {/* Center Bilingual Logo */}
        <a
          href="#"
          aria-label="noora's home"
          className="flex shrink-0 items-center justify-center transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="gold" size="md" className="[&_img]:h-8 sm:[&_img]:h-11" />
        </a>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search collection"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 text-ivory/90 transition-all hover:bg-ivory/20 hover:text-[#EAD196] sm:h-10 sm:w-10"
          >
            <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenPincode}
            className="hidden items-center gap-1.5 rounded-full bg-[#0B2A1C]/55 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-ivory/95 transition-all hover:bg-[#0B2A1C]/80 sm:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#EAD196]" aria-hidden="true" />
            <span className="tracking-wide">
              {selectedPincode ? `Deliver to ${selectedPincode}` : 'Check Pincode'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPincode}
            aria-label="Check delivery pincode"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 text-ivory/90 transition-all hover:bg-ivory/20 hover:text-[#EAD196] sm:hidden"
          >
            <MapPin className="h-3.5 w-3.5 text-[#EAD196]" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="relative inline-flex items-center gap-1 rounded-full bg-ivory/15 px-2 py-1.5 text-xs font-medium tracking-[0.12em] text-ivory uppercase transition-all hover:bg-[#EAD196] hover:text-cocoa sm:gap-2 sm:px-3.5 sm:py-2"
          >
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="hidden md:inline">Bag</span>
            <span
              className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EAD196] px-1 text-[10px] font-semibold text-cocoa sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]"
              data-testid="cart-badge"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-ivory/10 bg-[#0E3422]/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-xs font-medium tracking-[0.16em] text-ivory uppercase hover:text-[#EAD196]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPincode();
              }}
              className="mt-1 inline-flex items-center gap-2 self-start rounded-full bg-ivory/10 px-3.5 py-1.5 text-xs text-[#EAD196]"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{selectedPincode ? `Pincode: ${selectedPincode}` : 'Check Cold-Chain Pincode'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
