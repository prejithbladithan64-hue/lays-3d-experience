import type { KeyboardEvent } from 'react';
import { FLAVORS, type FlavorProduct } from '../data/flavors';

interface FlavorSelectorProps {
  selectedFlavor: FlavorProduct;
  onSelectFlavor: (flavor: FlavorProduct) => void;
}

export function FlavorSelector({ selectedFlavor, onSelectFlavor }: FlavorSelectorProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = FLAVORS.findIndex((f) => f.id === selectedFlavor.id);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onSelectFlavor(FLAVORS[(idx + 1) % FLAVORS.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onSelectFlavor(FLAVORS[(idx - 1 + FLAVORS.length) % FLAVORS.length]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="eyebrow">02 · Verified Lay&apos;s India Catalogue ({FLAVORS.length} Flavours)</span>
        <span style={{ fontSize: '0.76rem', color: 'var(--fg-muted)' }}>
          Select a pack or scroll chapters below
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Select Lay's India flavour"
        onKeyDown={handleKeyDown}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
          gap: '0.65rem',
        }}
      >
        {FLAVORS.map((flavor) => {
          const isSelected = flavor.id === selectedFlavor.id;
          return (
            <button
              key={flavor.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectFlavor(flavor)}
              className="glass-panel"
              style={{
                textAlign: 'left',
                padding: '0.65rem 0.75rem',
                cursor: 'pointer',
                borderColor: isSelected ? flavor.accentColors[0] : 'rgba(255,255,255,0.1)',
                boxShadow: isSelected
                  ? `0 0 0 1px ${flavor.accentColors[0]}, 0 10px 24px -10px ${flavor.accentColors[1]}`
                  : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
              }}
            >
              <img
                src={flavor.packetImages.front}
                alt=""
                loading="lazy"
                style={{
                  width: '38px',
                  height: '46px',
                  objectFit: 'contain',
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.06)',
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <span
                  className="font-display"
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: 'var(--fg)',
                    display: 'block',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {flavor.displayName.replace("Lay's ", '')}
                </span>
                <span style={{ fontSize: '0.68rem', color: 'var(--fg-muted)', display: 'block' }}>
                  {flavor.geometryType === 'canister' ? 'Stax Canister' : flavor.productFamily}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
