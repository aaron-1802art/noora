import type { PincodeServiceability, ProductItem } from '../types/store';

export const FREE_COLD_CHAIN_THRESHOLD_INR = 799;
export const PROMO_CODE = 'LEGACY10';
export const BOX_WEIGHT_LABEL = '250g Box';
export const CUSTOM_BOX_PRICE_INR = 799;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'box-250g-pistachio-saffron',
    name: 'AlUla Pistachio & Saffron',
    subtitle: '250g Signature Gift Box',
    tierId: 'signature-250g',
    pieceCount: '250g Net Wt.',
    priceInr: 699,
    finish: 'Ivory',
    image: '/products/ivory-tray-collection.png',
    flavors: ['Iranian Pistachio Praline', 'Kashmiri Saffron', '55% Couverture'],
    badge: 'Bestseller',
  },
  {
    id: 'box-250g-hazelnut-praline',
    name: 'Roasted Hazelnut Gianduja',
    subtitle: '250g Reserve Gianduja Box',
    tierId: 'signature-250g',
    pieceCount: '250g Net Wt.',
    priceInr: 749,
    finish: 'Ivory',
    image: '/products/ivory-tray-collection.png',
    flavors: ['Piedmont Hazelnut Gianduja', 'Feuilletine Crunch', 'Milk Couverture'],
  },
  {
    id: 'box-250g-orange-dark',
    name: 'Candied Orange & 70% Dark',
    subtitle: '250g Single-Origin Dark Box',
    tierId: 'signature-250g',
    pieceCount: '250g Net Wt.',
    priceInr: 699,
    finish: 'Burgundy',
    image: '/products/ivory-tray-collection.png',
    flavors: ['Seville Candied Peel', '70% Single-Origin Dark', 'Flaky Sea Salt'],
    badge: 'Single-Origin',
  },
  {
    id: 'box-250g-emerald-reserve',
    name: 'Royal Botanical Assortment',
    subtitle: '250g Collector Assorted Box',
    tierId: 'signature-250g',
    pieceCount: '250g Net Wt.',
    priceInr: 899,
    finish: 'Emerald',
    image: '/products/emerald-gift-box.png',
    flavors: ['24K Gold Leaf Pistachio', 'Saffron Rose Praline', '72% Single-Origin Dark'],
    badge: 'Free Cold-Chain Shipping',
  },
];

export const CURATED_FLAVORS = [
  'Iranian Pistachio Praline & Kashmiri Saffron',
  'Piedmont Hazelnut Gianduja Crunch',
  'Candied Seville Orange & 70% Single-Origin Dark',
  'Damask Rosewater & Roasted Marzipan Almond',
  'Malabar Cardamom & 55% Velvet Couverture',
  'Caramelised Pecan & Salted Blonde Chocolate',
];

const PINCODE_PREFIX_MAP: Record<string, { city: string; state: string; etaDays: string; coldChainType: string }> = {
  '400': {
    city: 'Mumbai',
    state: 'Maharashtra',
    etaDays: 'Same-Day / 24 Hours',
    coldChainType: 'Chilled Courier + Thermal Gel Pack (14°C–18°C)',
  },
  '411': {
    city: 'Pune',
    state: 'Maharashtra',
    etaDays: '24–36 Hours',
    coldChainType: 'Insulated Air-Line + Phase-Change Gel Pack',
  },
  '110': {
    city: 'New Delhi',
    state: 'Delhi NCR',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '122': {
    city: 'Gurugram',
    state: 'Haryana',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '201': {
    city: 'Noida',
    state: 'Uttar Pradesh',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '560': {
    city: 'Bengaluru',
    state: 'Karnataka',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '500': {
    city: 'Hyderabad',
    state: 'Telangana',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '600': {
    city: 'Chennai',
    state: 'Tamil Nadu',
    etaDays: '24–48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '700': {
    city: 'Kolkata',
    state: 'West Bengal',
    etaDays: '48 Hours',
    coldChainType: 'Priority Air Cold-Chain + Thermal Foil Liner',
  },
  '380': {
    city: 'Ahmedabad',
    state: 'Gujarat',
    etaDays: '24–36 Hours',
    coldChainType: 'Insulated Cold-Chain Express + Gel Pack',
  },
  '302': {
    city: 'Jaipur',
    state: 'Rajasthan',
    etaDays: '48 Hours',
    coldChainType: 'Insulated Air-Line + Dual Thermal Pack',
  },
};

export function checkPincodeServiceability(rawPincode: string): PincodeServiceability {
  const cleaned = rawPincode.replace(/\D/g, '').slice(0, 6);
  if (cleaned.length !== 6 || cleaned.startsWith('0') || cleaned.startsWith('9')) {
    return {
      pincode: cleaned,
      city: 'Outside Standard Zone',
      state: 'India',
      serviceable: false,
      etaDays: 'Unavailable',
      coldChainType: 'Please verify a valid 6-digit Indian PIN code (e.g. 400001, 110001, 560001).',
    };
  }

  const prefix = cleaned.slice(0, 3);
  const match = PINCODE_PREFIX_MAP[prefix];

  if (match) {
    return {
      pincode: cleaned,
      ...match,
      serviceable: true,
    };
  }

  return {
    pincode: cleaned,
    city: 'Pan-India Cold-Chain Zone',
    state: 'India',
    serviceable: true,
    etaDays: '48–72 Hours',
    coldChainType: 'Insulated Thermal Box + Food-Grade Coolant Pack',
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
