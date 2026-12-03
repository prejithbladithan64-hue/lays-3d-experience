import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

interface NavBarProps {
  scrollProgress: number;
  activeSection: string;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onOpenRetailer: () => void;
}

const NAV_LINKS = [
  { id: 'hero-cinematic', label: 'Studio' },
  { id: 'flavour-universe', label: 'Flavour Worlds' },
  { id: 'crunch-microworld', label: 'Crunch Macro' },
  { id: 'comparison-gallery', label: 'Gallery & Audit' },
];

export function NavBar({
  scrollProgress,
  activeSection,
  reducedMotion,
  onToggleReducedMotion,
  onOpenRetailer,
}: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        background: 'rgba(6, 5, 9, 0.78)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Page scroll progress indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '2px',
          width: `${Math.round(scrollProgress * 100)}%`,
          background: 'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))',
          transition: 'width 0.08s linear',
        }}
      />

      <div
        className="container nav-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: '0.75rem',
          minHeight: '66px',
        }}
      >
        <a
          href="#hero-cinematic"
          className="brand-link"
          style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}
          aria-label="Lay's India 3D Flavour Universe Home"
        >
          <img
            src={assetUrl('assets/packets/magic-masala-front.jpg')}
            alt=""
            style={{
              width: '28px',
              height: '38px',
              objectFit: 'cover',
              borderRadius: '5px',
              border: '1px solid rgba(245, 158, 11, 0.45)',
              flexShrink: 0,
            }}
          />
          <div style={{ minWidth: 0 }}>
            <span
              className="font-display"
              style={{
                fontWeight: 800,
                fontSize: 'clamp(0.82rem, 3.2vw, 0.98rem)',
                display: 'block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              LAY&apos;S · INDIA
            </span>
            <span
              className="brand-subtitle"
              style={{ fontSize: '0.66rem', color: 'var(--fg-muted)', letterSpacing: '0.08em', display: 'block' }}
            >
              3D FLAVOUR UNIVERSE
            </span>
          </div>
        </a>

        {/* Desktop centered navigation */}
        <nav aria-label="Primary navigation" className="desktop-nav">
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.35rem',
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? 'var(--accent-primary)' : 'var(--fg-muted)',
                      padding: '0.45rem 0.25rem',
                      borderBottom: isActive ? '2px solid var(--accent-primary)' : '2px solid transparent',
                      transition: 'color 0.2s ease, border-color 0.2s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn-ghost desktop-only-btn"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            title="Toggle global motion preference"
            style={{ padding: '0.48rem 0.85rem', fontSize: '0.78rem' }}
          >
            <Sparkles size={14} aria-hidden="true" />
            {reducedMotion ? 'Motion: Reduced' : 'Motion: Full'}
          </button>

          <button type="button" className="btn-primary desktop-only-btn" onClick={onOpenRetailer}>
            Find a Retailer
          </button>

          <button
            type="button"
            className="btn-ghost mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            style={{ padding: '0.5rem 0.75rem' }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div
          role="region"
          aria-label="Mobile navigation"
          style={{
            padding: '1rem 1.25rem 1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(6, 5, 9, 0.96)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: '0.65rem 0.5rem',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: activeSection === link.id ? 'var(--accent-primary)' : 'var(--fg)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {link.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                onToggleReducedMotion();
                setMobileOpen(false);
              }}
            >
              {reducedMotion ? 'Motion: Reduced' : 'Motion: Full'}
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setMobileOpen(false);
                onOpenRetailer();
              }}
            >
              Find a Retailer
            </button>
          </div>
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        @media (max-width: 960px) {
          .nav-grid { grid-template-columns: 1fr auto !important; }
          .desktop-nav, .desktop-only-btn { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
        @media (max-width: 480px) {
          .brand-subtitle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
