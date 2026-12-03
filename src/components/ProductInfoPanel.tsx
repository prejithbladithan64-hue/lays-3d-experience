import { MapPin, ShieldCheck, Eye } from 'lucide-react';
import type { FlavorProduct } from '../data/flavors';
import type { CameraViewPreset } from '../canvas/ExperienceCanvas';

interface ProductInfoPanelProps {
  flavor: FlavorProduct;
  cameraPreset: CameraViewPreset;
  onToggleCameraPreset: () => void;
  onOpenRetailer: () => void;
  onPulseShake: () => void;
}

export function ProductInfoPanel({
  flavor,
  cameraPreset,
  onToggleCameraPreset,
  onOpenRetailer,
  onPulseShake,
}: ProductInfoPanelProps) {
  return (
    <div
      className="glass-panel reveal-panel"
      style={{ padding: 'clamp(1.25rem, 2.5vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1.05rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow" style={{ margin: '0 0 0.3rem' }}>
            {flavor.productFamily} · {flavor.status}
          </p>
          <h2 className="section-title" style={{ margin: 0 }}>
            {flavor.displayName}
          </h2>
          {flavor.hindiName && (
            <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {flavor.hindiName} · {flavor.subtitle}
            </p>
          )}
          {!flavor.hindiName && (
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {flavor.subtitle}
            </p>
          )}
        </div>

        <span
          title={flavor.dietaryMark}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.7rem',
            borderRadius: '999px',
            border: '1px solid rgba(52, 211, 153, 0.35)',
            fontSize: '0.74rem',
            color: '#a7f3d0',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '2px',
              border: '1px solid #34d399',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ width: '5px', height: '5px', borderRadius: '999px', background: '#34d399' }} />
          </span>
          Vegetarian
        </span>
      </div>

      <p className="body-lead" style={{ margin: 0, fontSize: '0.95rem' }}>
        {flavor.productDescription}
      </p>

      {/* Taste notes */}
      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        {flavor.tasteProfile.notes.map((note) => (
          <span
            key={note}
            style={{
              fontSize: '0.74rem',
              padding: '0.3rem 0.65rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--fg)',
            }}
          >
            {note}
          </span>
        ))}
      </div>

      {/* Verified Pack & MRP Specs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
          gap: '0.75rem',
        }}
      >
        <div style={{ padding: '0.75rem', borderRadius: '0.85rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--fg-muted)', display: 'block' }}>CUT &amp; 3D FORM</span>
          <strong style={{ fontSize: '0.9rem' }}>
            {flavor.tasteProfile.cutStyle} ({flavor.geometryType === 'canister' ? 'Canister' : 'Pouch'})
          </strong>
        </div>

        <div style={{ padding: '0.75rem', borderRadius: '0.85rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--fg-muted)', display: 'block' }}>VERIFIED WEIGHTS</span>
          <strong style={{ fontSize: '0.86rem' }}>{flavor.netWeights.join(' · ')}</strong>
        </div>

        <div style={{ padding: '0.75rem', borderRadius: '0.85rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--fg-muted)', display: 'block' }}>VERIFIED MRP</span>
          <strong style={{ fontSize: '0.86rem' }}>
            {flavor.mrpEntries.length > 0
              ? flavor.mrpEntries.map((m) => `₹${m.amount} (${m.weight})`).slice(0, 2).join(' · ')
              : 'Information not supplied'}
          </strong>
        </div>
      </div>

      <div
        style={{
          padding: '0.8rem 1rem',
          borderRadius: '0.85rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          fontSize: '0.79rem',
          color: 'var(--fg-muted)',
          display: 'flex',
          gap: '0.6rem',
          alignItems: 'flex-start',
        }}
      >
        <ShieldCheck size={16} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong style={{ color: 'var(--fg)' }}>Energy / Ingredients:</strong>{' '}
          {flavor.nutritionPer20g ?? 'Information not supplied'} · Back-of-pack ingredients/allergens pending source upload.
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn-primary" onClick={onOpenRetailer}>
          <MapPin size={16} aria-hidden="true" />
          {flavor.availabilityProvider.label}
        </button>

        <button type="button" className="btn-ghost" onClick={onToggleCameraPreset}>
          <Eye size={16} aria-hidden="true" />
          {cameraPreset === 'hero' ? '3/4 Studio Angle' : 'Front Hero Angle'}
        </button>

        <button type="button" className="btn-ghost" onClick={onPulseShake}>
          Crinkle Shake
        </button>
      </div>
    </div>
  );
}
