export type BoxFinish = 'Burgundy' | 'Emerald' | 'Ivory';

export interface TastingTier {
  id: string;
  tierNumber: string;
  title: string;
  priceRange: string;
  pieceCount: string;
  description: string;
  highlights: string[];
  accentLabel: string;
  featuredProductId: string;
  supportsFinishToggle?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  tierId: string;
  pieceCount: string;
  priceInr: number;
  finish: BoxFinish;
  image: string;
  flavors: string[];
  badge?: string;
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  priceInr: number;
  quantity: number;
  image: string;
  finish?: BoxFinish;
  giftNote?: string;
}

export interface PincodeServiceability {
  pincode: string;
  city: string;
  state: string;
  serviceable: boolean;
  etaDays: string;
  coldChainType: string;
}
