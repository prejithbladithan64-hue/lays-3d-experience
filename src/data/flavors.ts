import { assetUrl } from '../utils/assetUrl';
import { FLAVOR_THEMES, type FlavorThemeTokens, type ThemePaletteId } from '../design/themeTokens';

export type PackageGeometryType = 'pouch' | 'canister';
export type ProductFamily =
  | 'Core Potato Chips'
  | 'Hot Chips Style'
  | 'Wafer Style'
  | 'Stax Canister (Imported)';

export interface MrpEntry {
  weight: string;
  amount: number | null;
  currency: string;
  region: string;
  checkedAt: string;
  source: string;
}

export interface FlavorProduct {
  id: string;
  slug: string;
  productFamily: ProductFamily;
  geometryType: PackageGeometryType;
  themeId: ThemePaletteId;
  displayName: string;
  hindiName?: string;
  subtitle: string;
  market: string;
  status: 'Active India Market' | 'Imported Listing (India Retail)';
  packetImages: {
    front: string;
    texture: string;
    back: string | null;
  };
  glbPath: string | null;
  accentColors: [string, string];
  backgroundLighting: FlavorThemeTokens;
  tasteProfile: {
    heatLevel: string;
    notes: string[];
    cutStyle: string;
  };
  nutritionPer20g: string | null;
  ingredients: string | null;
  allergens: string | null;
  dietaryMark: 'Vegetarian (India Green Dot)';
  netWeights: string[];
  mrpEntries: MrpEntry[];
  availabilityProvider: {
    type: 'retail-locator';
    label: string;
  };
  productDescription: string;
  verificationStatus: 'verified';
  sourceUrls: string[];
}

export const FLAVORS: FlavorProduct[] = [
  {
    id: 'india-magic-masala',
    slug: 'india-magic-masala',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'masala-blue',
    displayName: "Lay's India's Magic Masala",
    hindiName: 'à¤®à¥ˆà¤œà¤¿à¤• à¤®à¤¸à¤¾à¤²à¤¾',
    subtitle: 'Chatpata Masala Flavour Â· Krinkle Cut',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/magic-masala-front.jpg'),
      texture: assetUrl('assets/packets/magic-masala-front.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#1a8fe3', '#f59e0b'],
    backgroundLighting: FLAVOR_THEMES['masala-blue'],
    tasteProfile: {
      heatLevel: 'Medium-Hot Â· Chatpata Spice',
      notes: ['Roasted Cumin & Coriander', 'Chilli & Garlic', 'Krinkle Crunch'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: 'Information not supplied on opening frame',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['52g (Hero Pack)', '52.9g / 58g', '75g', '80g', '143g'],
    mrpEntries: [
      { weight: '52.9g / 58g', amount: 25, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '75g', amount: 35, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '80g', amount: 48, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'DMart Ready / Zepto India' },
      { weight: '143g', amount: 81, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      "Lay's India's signature blue-pack Chatpata Masala potato chips, anchored to the client-supplied 52g Krinkle Cut opening showcase.",
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-indias-magic-masala-crunchy-potato-chips/pvid/07878a63-2656-4618-a7cc-ecfe8c2faf22',
      'https://www.dmart.in/product/lays-indias-magic-masala-chips',
    ],
  },
  {
    id: 'classic-salted',
    slug: 'classic-salted',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'salted-gold',
    displayName: "Lay's Classic Salted",
    subtitle: 'Made with Finest Potatoes Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/classic-salted/front.jpg'),
      texture: assetUrl('assets/packets/classic-salted/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#facc15', '#d97706'],
    backgroundLighting: FLAVOR_THEMES['salted-gold'],
    tasteProfile: {
      heatLevel: 'Mild Â· Pure Sea Salt',
      notes: ['Farm-Grown Potato', 'Fine Salt', 'No Artificial Colours & Flavours'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '111 kcal per 20g serve (6% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 51g', '75g', '80g'],
    mrpEntries: [
      { weight: '75g', amount: 35, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '80g', amount: 48, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'DMart Ready / Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Golden yellow 2026 refresh pack featuring pure salted potato chips with no artificial colours or flavours.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-classic-salted-crunchy-potato-chips/pvid/12cdefc2-c4c6-4a74-8b63-cefd3e293a3c',
      'https://www.dmart.in/product/lays-classic-salted-potato-chips',
    ],
  },
  {
    id: 'american-cream-onion',
    slug: 'american-cream-onion',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'cream-green',
    displayName: "Lay's American Style Cream & Onion",
    subtitle: 'Creamy Herb & Onion Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/american-cream-onion/front.jpg'),
      texture: assetUrl('assets/packets/american-cream-onion/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#4ade80', '#16a34a'],
    backgroundLighting: FLAVOR_THEMES['cream-green'],
    tasteProfile: {
      heatLevel: 'Mild Â· Savoury & Creamy',
      notes: ['Sour Cream', 'Spring Onion', 'Herb Seasoning'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '107 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 58g', '75g', '80g', '143g'],
    mrpEntries: [
      { weight: '48g / 58g', amount: 25, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '75g', amount: 35, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '80g', amount: 48, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'DMart Ready / Zepto India' },
      { weight: '143g', amount: 81, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Vibrant meadow-green 2026 refresh pack pairing creamy dairy notes with crisp onion and garden herbs.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-american-cream-onion-flavour-potato-chips/pvid/1e28f2c0-fbc5-4366-9efb-a65bd12428cb',
      'https://www.dmart.in/product/lays-american-cream-onion-potato-chips',
    ],
  },
  {
    id: 'spanish-tomato-tango',
    slug: 'spanish-tomato-tango',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'tomato-red',
    displayName: "Lay's Spanish Tomato Tango",
    subtitle: 'Tangy Tomato & Chilli Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/spanish-tomato-tango/front.jpg'),
      texture: assetUrl('assets/packets/spanish-tomato-tango/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#ef4444', '#f97316'],
    backgroundLighting: FLAVOR_THEMES['tomato-red'],
    tasteProfile: {
      heatLevel: 'Mild-Tangy Â· Sweet Tomato',
      notes: ['Sun-Ripened Tomato', 'Tangy Spice', 'Subtle Red Chilli'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '105 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 58g', '75g', '80g'],
    mrpEntries: [
      { weight: '48g / 58g', amount: 25, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '75g', amount: 35, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '80g', amount: 48, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'DMart Ready' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Deep tomato-red 2026 refresh pack balancing tangy tomato sweetness with a gentle chilli finish.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-spanish-tomato-tango-flavour-potato-chips/pvid/64cfe3fd-d3f1-431f-9655-d57c3a38e1d4',
      'https://www.dmart.in/product/lays-spanish-tomato-tango-chips',
    ],
  },
  {
    id: 'hot-n-sweet-chilli',
    slug: 'hot-n-sweet-chilli',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'chilli-amber',
    displayName: "Lay's West Indies' Hot 'N' Sweet Chilli",
    subtitle: 'Sweet & Spicy Chilli Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/hot-n-sweet-chilli/front.jpg'),
      texture: assetUrl('assets/packets/hot-n-sweet-chilli/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#fb923c', '#ef4444'],
    backgroundLighting: FLAVOR_THEMES['chilli-amber'],
    tasteProfile: {
      heatLevel: 'Medium Â· Sweet-Heat Glaze',
      notes: ['Red Chilli', 'Caramelised Sweetness', 'Roasted Garlic'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '107 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 58g', '80g / 82g'],
    mrpEntries: [
      { weight: '48g / 58g', amount: 25, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
      { weight: '80g / 82g', amount: 48, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Burnt-orange 2026 refresh pack blending fiery red chilli and aromatic garlic with a sweet glaze.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-west-indies-hot-n-sweet-chilli-potato-chips/pvid/70bda37d-7f15-4189-b90c-e16dc170d950',
    ],
  },
  {
    id: 'chile-lemon',
    slug: 'chile-lemon',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'limon-emerald',
    displayName: "Lay's Chile LimÃ³n",
    subtitle: 'Zesty Lime & Red Chilli Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/chile-lemon/front.jpg'),
      texture: assetUrl('assets/packets/chile-lemon/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#34d399', '#a3e635'],
    backgroundLighting: FLAVOR_THEMES['limon-emerald'],
    tasteProfile: {
      heatLevel: 'Tangy-Hot Â· Citrus Zest',
      notes: ['Fresh Lime Zest', 'Crushed Red Chilli', 'Bright Acidity'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '107 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 58g'],
    mrpEntries: [
      { weight: '48g / 58g', amount: 20, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Deep emerald 2026 refresh pack pairing sharp lime citrus with vibrant red chilli heat.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-chile-lemon-flavour-crunchy-potato-chips/pvid/7ffb904c-6169-46a2-9c9f-bdfc287572c7',
    ],
  },
  {
    id: 'sizzling-hot',
    slug: 'sizzling-hot',
    productFamily: 'Core Potato Chips',
    geometryType: 'pouch',
    themeId: 'sizzlin-plum',
    displayName: "Lay's Sizzlin' Hot",
    subtitle: 'Intense Flame Chilli Â· 2026 Refresh Pack',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/sizzling-hot/front.jpg'),
      texture: assetUrl('assets/packets/sizzling-hot/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#e879f9', '#f97316'],
    backgroundLighting: FLAVOR_THEMES['sizzlin-plum'],
    tasteProfile: {
      heatLevel: 'High Â· Sizzlinâ€™ Spice',
      notes: ['Fiery Red Chilli', 'Smoky Pepper', 'Bold Crunch'],
      cutStyle: 'Krinkle Cut',
    },
    nutritionPer20g: '108 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g / 52.9g'],
    mrpEntries: [
      { weight: '48g / 52.9g', amount: 20, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India (Selling Price)' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Deep plum-purple 2026 refresh pack with flame accents, formulated for high-heat chilli enthusiasts.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-sizzling-hot-spicy-potato-chips/pvid/918d66a3-516f-4650-ba60-661c9f91bbb0',
    ],
  },
  {
    id: 'asian-fiery-chilli',
    slug: 'asian-fiery-chilli',
    productFamily: 'Hot Chips Style',
    geometryType: 'pouch',
    themeId: 'fiery-crimson',
    displayName: "Lay's Hot Chips Style Asian Fiery Chilli",
    subtitle: 'Hot Chips Style Â· Best Ever Chilli Flavour',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/asian-fiery-chilli/front.jpg'),
      texture: assetUrl('assets/packets/asian-fiery-chilli/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#ef4444', '#fbbf24'],
    backgroundLighting: FLAVOR_THEMES['fiery-crimson'],
    tasteProfile: {
      heatLevel: 'Extra Hot Â· Asian Chilli',
      notes: ['Crushed Red Chilli', 'Hot-Shop Style Crisp', 'Aromatic Spice'],
      cutStyle: 'Flat Cut',
    },
    nutritionPer20g: 'Information not supplied on front pack',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['53g / 54g'],
    mrpEntries: [
      { weight: '53g / 54g', amount: 25, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Inspired by South Indian hot-chips shops, featuring flat-cut crisps coated in fiery Asian chilli seasoning.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-hot-chips-style-asian-fiery-chilli-flavour-potato-chips/pvid/5297a83c-77c0-4bf8-970a-947a7caabf85',
    ],
  },
  {
    id: 'wafers-salt-pepper',
    slug: 'wafers-salt-pepper',
    productFamily: 'Wafer Style',
    geometryType: 'pouch',
    themeId: 'wafer-cobalt',
    displayName: "Lay's Wafer Chips Salt with Pepper",
    subtitle: 'Ultra-Thin Wafer Style Â· Salt & Cracked Pepper',
    market: 'India',
    status: 'Active India Market',
    packetImages: {
      front: assetUrl('assets/packets/wafers-salt-pepper/front.jpg'),
      texture: assetUrl('assets/packets/wafers-salt-pepper/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#60a5fa', '#e2e8f0'],
    backgroundLighting: FLAVOR_THEMES['wafer-cobalt'],
    tasteProfile: {
      heatLevel: 'Mild-Peppery Â· Delicate Crunch',
      notes: ['Black Peppercorn', 'Fine Salt', 'Ultra-Thin Wafer'],
      cutStyle: 'Thin Wafer Cut',
    },
    nutritionPer20g: '108 kcal per 20g serve (5% Adult RDA)',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['48g'],
    mrpEntries: [
      { weight: '48g', amount: 20, currency: 'INR', region: 'India', checkedAt: '2026-12-03', source: 'Zepto India (Selling Price)' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Cobalt-blue Wafer Style pouch offering ultra-thin, light potato wafers seasoned with salt and cracked black pepper.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-wafers-salt-with-pepper-flavour-potato-chips/pvid/d86d05e4-4ea6-4a61-a185-b101c1094509',
    ],
  },
  {
    id: 'stax-sour-cream-onion',
    slug: 'stax-sour-cream-onion',
    productFamily: 'Stax Canister (Imported)',
    geometryType: 'canister',
    themeId: 'stax-emerald',
    displayName: "Lay's Stax Sour Cream & Onion",
    subtitle: '3D Cylindrical Canister Â· Imported Retail Listing',
    market: 'India Retail (Imported SEA Pack)',
    status: 'Imported Listing (India Retail)',
    packetImages: {
      front: assetUrl('assets/packets/stax-sour-cream-onion/front.jpg'),
      texture: assetUrl('assets/packets/stax-sour-cream-onion/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#4ade80', '#facc15'],
    backgroundLighting: FLAVOR_THEMES['stax-emerald'],
    tasteProfile: {
      heatLevel: 'Mild Â· Creamy Stacked Crisp',
      notes: ['Sour Cream', 'Chives & Onion', 'Uniform Stacked Crisp'],
      cutStyle: 'Stacked Saddle Crisp',
    },
    nutritionPer20g: 'Information not supplied on front canister view',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['90g'],
    mrpEntries: [
      { weight: '90g', amount: 160, currency: 'INR', region: 'India (Imported)', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Imported Layâ€™s Stax cylindrical canister sold on Indian quick-commerce, rendered on a dedicated 3D canister mesh.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-stax-sour-cream-onion-flavour-potato-chips/pvid/fe2961bf-8b4f-4092-b50f-f3f1dac81034',
    ],
  },
  {
    id: 'stax-cheddar-cheese',
    slug: 'stax-cheddar-cheese',
    productFamily: 'Stax Canister (Imported)',
    geometryType: 'canister',
    themeId: 'stax-cheddar',
    displayName: "Lay's Stax Cheddar Cheese",
    subtitle: '3D Cylindrical Canister Â· Imported Retail Listing',
    market: 'India Retail (Imported SEA Pack)',
    status: 'Imported Listing (India Retail)',
    packetImages: {
      front: assetUrl('assets/packets/stax-cheddar-cheese/front.jpg'),
      texture: assetUrl('assets/packets/stax-cheddar-cheese/texture.jpg'),
      back: null,
    },
    glbPath: null,
    accentColors: ['#fbbf24', '#ea580c'],
    backgroundLighting: FLAVOR_THEMES['stax-cheddar'],
    tasteProfile: {
      heatLevel: 'Mild Â· Sharp Cheddar',
      notes: ['Aged Cheddar', 'Toasted Savoury Crisp', 'Uniform Stacked Crisp'],
      cutStyle: 'Stacked Saddle Crisp',
    },
    nutritionPer20g: 'Information not supplied on front canister view',
    ingredients: null,
    allergens: null,
    dietaryMark: 'Vegetarian (India Green Dot)',
    netWeights: ['90g'],
    mrpEntries: [
      { weight: '90g', amount: 160, currency: 'INR', region: 'India (Imported)', checkedAt: '2026-12-03', source: 'Zepto India' },
    ],
    availabilityProvider: { type: 'retail-locator', label: 'Find a Retailer' },
    productDescription:
      'Imported Layâ€™s Stax Cheddar Cheese cylindrical canister sold on Indian quick-commerce, rendered on a dedicated 3D canister mesh.',
    verificationStatus: 'verified',
    sourceUrls: [
      'https://www.zepto.com/pn/lays-stax-cheddar-cheese-flavour-potato-chips/pvid/36362bbf-0877-4d20-937e-94e17806a743',
    ],
  },
];
