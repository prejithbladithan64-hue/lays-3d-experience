import { ArrowUp, MapPin } from 'lucide-react';
import type { FlavorProduct } from '../data/flavors';
import { assetUrl } from '../utils/assetUrl';

interface FinalHeroProps {
  flavor: FlavorProduct;
  onOpenRetailer: () => void;
}

export function FinalHero({ flavor, onOpenRetailer }: FinalHeroProps) {
  return (
    <footer
      id="retail-hero"
      style={{
        padding: 'clamp(3.5rem, 8vw, 6rem) 0 2.5rem',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'linear-gradient(180deg, transparent, rgba(6,5,9,0.92))',
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div
          className="glass-panel"
          style={{
            padding: 'clamp(1.5rem, 4vw, 3rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p className="eyebrow" style={{ margin: 0 }}>
              Final Product Hero
            </p>
            <h2 className="section-title" style={{ margin: 0 }}>
              {flavor.displayName}
            </h2>
            <p className="body-lead" style={{ margin: 0 }}>
              {flavor.productDescription}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn-primary" onClick={onOpenRetailer}>
                <MapPin size={16} aria-hidden="true" />
                Find a Retailer
              </button>
              <a href="#hero-cinematic" className="btn-ghost">
                <ArrowUp size={16} aria-hidden="true" />
                Back to Top
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src={flavor.packetImages.front ?? assetUrl('assets/packets/magic-masala-front.jpg')}
              alt={`${flavor.displayName} hero pack`}
              style={{
                maxHeight: '280px',
                width: 'auto',
                borderRadius: '12px',
                boxShadow: '0 24px 60px rgba(232, 122, 30, 0.25)',
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.76rem',
            color: 'var(--fg-muted)',
          }}
        >
          <p style={{ margin: 0 }}>
            Concept &amp; Interactive 3D Showcase built from client-supplied Magic Masala frames. Not an official
            PepsiCo / Lay&apos;s e-commerce storefront; unverified MRP, nutrition, and stock claims are intentionally omitted.
          </p>
          <span>React · Three.js · R3F · GSAP ScrollTrigger</span>
        </div>
      </div>
    </footer>
  );
}
