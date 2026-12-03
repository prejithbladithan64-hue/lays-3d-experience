import type { FlavorThemeTokens } from '../design/themeTokens';
import { ExperienceCanvas } from '../canvas/ExperienceCanvas';

interface CrunchMicroWorldProps {
  theme: FlavorThemeTokens;
  dpr: [number, number];
  particleCount: number;
  reducedMotion: boolean;
}

export function CrunchMicroWorld({ theme, dpr, particleCount, reducedMotion }: CrunchMicroWorldProps) {
  return (
    <section
      id="crunch-microworld"
      aria-label="Macro 3D ridged chip texture inspection"
      style={{
        padding: 'clamp(3.5rem, 8vw, 6.5rem) 0',
        background: `radial-gradient(circle at 70% 50%, rgba(232,122,30,0.12), ${theme.stageBg} 68%)`,
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p className="eyebrow" style={{ margin: 0 }}>
            03 · Texture &amp; Crunch Micro-World
          </p>
          <h2 className="section-title" style={{ margin: 0 }}>
            Krinkle-Cut Geometry,
            <br />
            Masala-Coated Ridges.
          </h2>
          <p className="body-lead" style={{ margin: 0 }}>
            Move your pointer across the stage to inspect the saddle-curved 3D chip mesh. Sinusoidal krinkle ridges
            catch the warm studio key light and masala rim accents, revealing the toasted seasoning texture extracted
            directly from the opening macro frame.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
              marginTop: '0.5rem',
            }}
          >
            <div className="glass-panel" style={{ padding: '0.85rem 1rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--fg-muted)', display: 'block' }}>SURFACE PROFILE</span>
              <strong style={{ fontSize: '0.92rem' }}>Deep Krinkle Ridges</strong>
            </div>
            <div className="glass-panel" style={{ padding: '0.85rem 1rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--fg-muted)', display: 'block' }}>INTERACTION</span>
              <strong style={{ fontSize: '0.92rem' }}>Pointer Macro Orbit</strong>
            </div>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            height: 'clamp(320px, 46vw, 480px)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <ExperienceCanvas
            mode="chip"
            theme={theme}
            dpr={dpr}
            particleCount={Math.max(16, Math.floor(particleCount * 0.5))}
            reducedMotion={reducedMotion}
          />
          <span
            style={{
              position: 'absolute',
              bottom: '0.85rem',
              left: '1rem',
              fontSize: '0.72rem',
              color: 'var(--fg-muted)',
              pointerEvents: 'none',
            }}
          >
            Live WebGL Macro Mesh · Move cursor to tilt
          </span>
        </div>
      </div>
    </section>
  );
}
