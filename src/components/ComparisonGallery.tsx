import { CheckCircle2, FileWarning } from 'lucide-react';
import { FLAVORS, type FlavorProduct } from '../data/flavors';
import { ASSET_AUDIT_LOG } from '../data/sources';

interface ComparisonGalleryProps {
  selectedFlavor: FlavorProduct;
  onSelectFlavor: (flavor: FlavorProduct) => void;
}

export function ComparisonGallery({ selectedFlavor, onSelectFlavor }: ComparisonGalleryProps) {
  return (
    <section
      id="comparison-gallery"
      aria-label="Flavour comparison gallery and asset verification audit"
      style={{
        padding: 'clamp(3.5rem, 8vw, 6.5rem) 0',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div className="reveal-panel" style={{ maxWidth: '720px' }}>
          <p className="eyebrow" style={{ margin: '0 0 0.5rem' }}>
            04 · Complete Verified Gallery &amp; Asset Audit
          </p>
          <h2 className="section-title" style={{ margin: '0 0 0.75rem' }}>
            11 Authentic Lay&apos;s India Worlds.
            <br />
            Every Pack Verified.
          </h2>
          <p className="body-lead" style={{ margin: 0 }}>
            Every card below maps to an individually acquired retail pack image and a dedicated 3D mesh &amp; lighting
            environment—pouch geometry for core/wafer/hot-chips packs and cylindrical geometry for Stax canisters.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: '1rem',
          }}
        >
          {FLAVORS.map((flavor) => {
            const isSelected = flavor.id === selectedFlavor.id;
            return (
              <article
                key={flavor.id}
                className="glass-panel reveal-panel"
                style={{
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  borderColor: isSelected ? flavor.accentColors[0] : 'rgba(255,255,255,0.1)',
                }}
              >
                <div
                  style={{
                    height: '168px',
                    borderRadius: '0.85rem',
                    overflow: 'hidden',
                    background: `radial-gradient(circle at 50% 45%, ${flavor.accentColors[0]}33, #09080d 78%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={flavor.packetImages.front}
                    alt={`${flavor.displayName} authentic packaging`}
                    loading="lazy"
                    style={{ height: '90%', width: 'auto', objectFit: 'contain', borderRadius: '6px' }}
                  />
                </div>

                <div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: flavor.accentColors[0],
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {flavor.productFamily}
                  </span>
                  <h3 className="font-display" style={{ margin: '0.2rem 0', fontSize: '1.02rem' }}>
                    {flavor.displayName}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--fg-muted)' }}>
                    {flavor.netWeights.slice(0, 2).join(' / ')}
                  </p>
                </div>

                <a
                  href={`#chapter-${flavor.slug}`}
                  className={isSelected ? 'btn-primary' : 'btn-ghost'}
                  onClick={() => onSelectFlavor(flavor)}
                  style={{ marginTop: 'auto' }}
                >
                  {isSelected ? 'Active 3D World' : 'Inspect 3D World'}
                </a>
              </article>
            );
          })}
        </div>

        {/* Workspace Asset Verification Log */}
        <div className="glass-panel reveal-panel" style={{ padding: '1.35rem' }}>
          <h3 className="font-display" style={{ margin: '0 0 1rem', fontSize: '1.1rem' }}>
            Asset Acquisition &amp; Verification Manifest
          </h3>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {ASSET_AUDIT_LOG.map((entry) => (
              <div
                key={entry.asset}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.65rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.65rem',
                  background: 'rgba(255,255,255,0.03)',
                  fontSize: '0.82rem',
                }}
              >
                {entry.status === 'pending' ? (
                  <FileWarning size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <CheckCircle2 size={16} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
                <div>
                  <strong style={{ color: 'var(--fg)' }}>{entry.asset}</strong>{' '}
                  <span style={{ color: 'var(--fg-muted)' }}>— {entry.details}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
