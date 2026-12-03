export interface AssetAuditEntry {
  asset: string;
  status: 'present' | 'acquired' | 'derived' | 'pending';
  details: string;
}

export const ASSET_AUDIT_LOG: AssetAuditEntry[] = [
  {
    asset: 'public/assets/frames/ezgif-frame-001.jpg .. 238.jpg',
    status: 'present',
    details: '238 client-supplied frames (1920x1080, 16:9) powering the continuous auto-looping Magic Masala opening hero.',
  },
  {
    asset: 'public/assets/packets/magic-masala-front.jpg & textures/masala-chip-albedo.jpg',
    status: 'derived',
    details: 'Extracted from client frames 238 and 001 for the Magic Masala 3D pouch and ridged chip PBR materials.',
  },
  {
    asset: 'public/assets/packets/{classic-salted, american-cream-onion, spanish-tomato-tango, hot-n-sweet-chilli, chile-lemon, sizzling-hot, asian-fiery-chilli, wafers-salt-pepper, stax-sour-cream-onion, stax-cheddar-cheese}/',
    status: 'acquired',
    details: '10 authentic front packaging references + edge-to-edge UV textures acquired from Zepto India / DMart listings (checked 2026-12-03).',
  },
  {
    asset: 'public/assets/references/laysrefresh-packrange-1200.jpg',
    status: 'acquired',
    details: '2026 Lay’s India brand refresh multi-pack visual reference from PotatoPro.',
  },
  {
    asset: 'Back-of-pack & side-gusset artwork',
    status: 'pending',
    details: 'Not available on retail card listings; 3D pouches use matching-hue metallic foil backs with clamped orbit so unverified nutrition/barcode copy is never fabricated.',
  },
  {
    asset: 'Additional checklist families (Wavy, Gourmet Kettle, Maxx, Crispz, Shapez Heartiez, Himalayan Pink Salt, Korean Chilli)',
    status: 'pending',
    details: 'Excluded from active 3D selector because individual high-res pack images were not present in accessible DMart/Zepto listings during this session (BigBasket returned HTTP 403).',
  },
];
