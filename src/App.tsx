import { useMemo, useState } from 'react';
import Silk from './components/Silk';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { LegacyStorySection } from './components/LegacyStorySection';
import { CustomBoxBuilderSection } from './components/CustomBoxBuilderSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { PincodeModal } from './components/PincodeModal';
import { SearchOverlay } from './components/SearchOverlay';
import { PRODUCTS } from './data/catalog';
import type { CartItem, ProductItem } from './types/store';

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: PRODUCTS[3].id,
      name: PRODUCTS[3].name,
      subtitle: PRODUCTS[3].subtitle,
      priceInr: PRODUCTS[3].priceInr,
      quantity: 1,
      image: PRODUCTS[3].image,
      finish: PRODUCTS[3].finish,
    },
  ]);
  const [selectedPincode, setSelectedPincode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPincodeOpen, setIsPincodeOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddCartItem = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, newItem];
    });
  };

  const handleAddProduct = (product: ProductItem) => {
    handleAddCartItem({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      priceInr: product.priceInr,
      quantity: 1,
      image: product.image,
      finish: product.finish,
    });
  };

  const handleAddCustomBox = (customItem: CartItem) => {
    setCartItems((prev) => [...prev, customItem]);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="relative min-h-screen bg-[#124730] text-ivory">
      {/* Fixed Botanical Emerald WebGL2 Silk Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <Silk
          color="#124730"
          sheenColor="#EAD196"
          speed={3.2}
          scale={1.15}
          rotation={0.35}
          sheen={0.55}
          depth={0.65}
          glow={0.18}
          noiseIntensity={1.2}
          mouseInteraction={true}
          clickRipple={true}
          intro={true}
          variation={7}
        />
      </div>

      {/* Foreground Storefront Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <AnnouncementBar />

        <Header
          cartCount={totalCartCount}
          selectedPincode={selectedPincode}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenPincode={() => setIsPincodeOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          {/* 1. Botanical Emerald Silk Band: Centered Minimal X-Ray Hero */}
          <HeroSection onAddTastingBox={handleAddCartItem} />

          {/* 2. Warm Ivory Editorial Band: 250g Box Collection */}
          <CatalogSection onAddToCart={handleAddProduct} />

          {/* 3. Botanical Emerald Silk Band: "From Noora's, with Legacy" AlUla Postcard Story */}
          <LegacyStorySection />

          {/* 4. Warm Ivory Editorial Band: Interactive 250g Custom Box Builder */}
          <CustomBoxBuilderSection onAddCustomBox={handleAddCustomBox} />
        </main>

        {/* 5. Botanical Emerald Silk Band: Minimal Luxury Footer */}
        <Footer onOpenPincode={() => setIsPincodeOpen(true)} />
      </div>

      {/* Interactive Drawers & Overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <PincodeModal
        isOpen={isPincodeOpen}
        currentPincode={selectedPincode}
        onClose={() => setIsPincodeOpen(false)}
        onSavePincode={(pin) => setSelectedPincode(pin)}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onAddToCart={handleAddProduct}
      />
    </div>
  );
}

export default App;
