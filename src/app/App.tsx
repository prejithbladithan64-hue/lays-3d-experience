import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAVORS, type FlavorProduct } from '../data/flavors';
import { VideoSequenceController } from '../cinematic/VideoSequenceController';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useQualityTier } from '../hooks/useQualityTier';
import { NavBar } from '../components/NavBar';
import { HeroCinematic } from '../components/HeroCinematic';
import { ExperienceCanvas, type CameraViewPreset } from '../canvas/ExperienceCanvas';
import { FlavorSelector } from '../components/FlavorSelector';
import { ProductInfoPanel } from '../components/ProductInfoPanel';
import { CrunchMicroWorld } from '../components/CrunchMicroWorld';
import { ComparisonGallery } from '../components/ComparisonGallery';
import { FinalHero } from '../components/FinalHero';
import { RetailerModal } from '../components/RetailerModal';

gsap.registerPlugin(ScrollTrigger);

function getInitialFlavor(): FlavorProduct {
  if (typeof window === 'undefined') return FLAVORS[0];
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('flavour') ?? params.get('flavor');
  const hash = window.location.hash.replace('#chapter-', '').replace('#', '');
  const match = FLAVORS.find((f) => f.slug === querySlug || f.slug === hash || f.id === querySlug);
  return match ?? FLAVORS[0];
}

export function App() {
  const osReducedMotion = useReducedMotion();
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const reducedMotion = motionOverride ?? osReducedMotion;

  const { dpr, particleCount, isTouch } = useQualityTier();

  const sequenceController = useMemo(
    () => new VideoSequenceController(isTouch ? 28 : 56),
    [isTouch]
  );

  const [selectedFlavor, setSelectedFlavor] = useState<FlavorProduct>(getInitialFlavor);
  const [cameraPreset, setCameraPreset] = useState<CameraViewPreset>('hero');
  const [retailerOpen, setRetailerOpen] = useState(false);
  const [shakePulse, setShakePulse] = useState(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero-cinematic');

  const appRootRef = useRef<HTMLDivElement>(null);
  const lastManualSelectAt = useRef(0);

  const handleSelectFlavor = (flavor: FlavorProduct, scrollToChapter = false) => {
    lastManualSelectAt.current = performance.now();
    setSelectedFlavor(flavor);
    if (scrollToChapter) {
      const el = document.getElementById(`chapter-${flavor.slug}`);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }
  };

  // Preload adjacent flavour textures for instant switching
  useEffect(() => {
    const idx = FLAVORS.findIndex((f) => f.id === selectedFlavor.id);
    const prev = FLAVORS[(idx - 1 + FLAVORS.length) % FLAVORS.length];
    const next = FLAVORS[(idx + 1) % FLAVORS.length];
    [prev, next].forEach((item) => {
      const img = new Image();
      img.src = item.packetImages.texture;
    });
  }, [selectedFlavor]);

  // Sync CSS theme custom properties to active flavour
  useEffect(() => {
    const t = selectedFlavor.backgroundLighting;
    const root = document.documentElement;
    root.style.setProperty('--stage-bg', t.stageBg);
    root.style.setProperty('--stage-bg-2', t.stageBgSecondary);
    root.style.setProperty('--ambient-glow', t.ambientGlow);
    root.style.setProperty('--accent-primary', t.accentPrimary);
    root.style.setProperty('--accent-secondary', t.accentSecondary);
    root.style.setProperty('--fg', t.foreground);
    root.style.setProperty('--fg-muted', t.foregroundMuted);
    root.style.setProperty('--surface', t.surface);
    root.style.setProperty('--surface-border', t.surfaceBorder);
  }, [selectedFlavor]);

  // GSAP ScrollTrigger: chapter-by-chapter 3D flavour transitions + visible section reveals
  useEffect(() => {
    if (!appRootRef.current) return;

    const ctx = gsap.context(() => {
      // Chapter triggers (activate flavour on forward & reverse scroll)
      FLAVORS.forEach((flavor) => {
        const el = document.getElementById(`chapter-${flavor.slug}`);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => {
            if (performance.now() - lastManualSelectAt.current > 650) {
              setSelectedFlavor(flavor);
            }
          },
          onEnterBack: () => {
            if (performance.now() - lastManualSelectAt.current > 650) {
              setSelectedFlavor(flavor);
            }
          },
        });
      });

      // Visible scroll-triggered reveals (blur-to-clear & slide-up)
      if (!reducedMotion) {
        const panels = gsap.utils.toArray<HTMLElement>('.reveal-panel');
        panels.forEach((panel) => {
          gsap.fromTo(
            panel,
            { y: 28, opacity: 0.15, filter: 'blur(4px)' },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, appRootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion]);

  // Track global scroll progress & active nav section
  useEffect(() => {
    const sections = ['hero-cinematic', 'flavour-universe', 'crunch-microworld', 'comparison-gallery', 'retail-hero'];
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.25) {
          setActiveSection(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerShakePulse = () => {
    setShakePulse(1);
    window.setTimeout(() => setShakePulse(0), 750);
  };

  return (
    <div ref={appRootRef}>
      <NavBar
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setMotionOverride((prev) => !(prev ?? osReducedMotion))}
        onOpenRetailer={() => setRetailerOpen(true)}
      />

      <main>
        {/* B. Automatic Continuous Auto-Looping Hero (No Entry Gate, No Manual Video Controls) */}
        <HeroCinematic sequenceController={sequenceController} reducedMotion={reducedMotion} />

        {/* C & D & E. Pinned 3D Flavour Stage + 11 Scroll-Activated Flavour Chapters */}
        <section
          id="flavour-universe"
          aria-label="Interactive 3D Flavour Worlds and Product Details"
          style={{
            padding: 'clamp(4rem, 7vw, 6rem) 0',
            background: `radial-gradient(circle at 25% 35%, ${selectedFlavor.accentColors[0]}22, var(--stage-bg) 70%)`,
            transition: 'background 0.85s ease',
          }}
        >
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <FlavorSelector
              selectedFlavor={selectedFlavor}
              onSelectFlavor={(f) => handleSelectFlavor(f, true)}
            />

            <div className="universe-layout">
              {/* Sticky 3D WebGL Product Stage */}
              <div className="universe-stage-col">
                <div
                  className="glass-panel"
                  style={{
                    height: 'clamp(360px, 50vw, 560px)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <ExperienceCanvas
                    mode="packet"
                    flavorId={selectedFlavor.id}
                    geometryType={selectedFlavor.geometryType}
                    textureUrl={selectedFlavor.packetImages.texture}
                    theme={selectedFlavor.backgroundLighting}
                    dpr={dpr}
                    particleCount={particleCount}
                    reducedMotion={reducedMotion}
                    shakePulse={shakePulse}
                    cameraPreset={cameraPreset}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '0.9rem',
                      left: '1rem',
                      right: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.72rem',
                      color: 'var(--fg-muted)',
                      pointerEvents: 'none',
                    }}
                  >
                    <span>
                      {selectedFlavor.geometryType === 'canister'
                        ? '3D Cylindrical Canister · Move pointer to inspect'
                        : '3D Pillow-Pouch Mesh · Move pointer to inspect'}
                    </span>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
                      {selectedFlavor.backgroundLighting.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Scrollable Flavour Chapters */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <ProductInfoPanel
                  flavor={selectedFlavor}
                  cameraPreset={cameraPreset}
                  onToggleCameraPreset={() =>
                    setCameraPreset((p) => (p === 'hero' ? 'three-quarter' : 'hero'))
                  }
                  onOpenRetailer={() => setRetailerOpen(true)}
                  onPulseShake={triggerShakePulse}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <p className="eyebrow" style={{ margin: '0.5rem 0 0' }}>
                    Scroll Through All {FLAVORS.length} Flavour Chapters
                  </p>
                  {FLAVORS.map((flavor, i) => {
                    const isActive = flavor.id === selectedFlavor.id;
                    return (
                      <article
                        key={flavor.id}
                        id={`chapter-${flavor.slug}`}
                        className="glass-panel"
                        onClick={() => handleSelectFlavor(flavor, false)}
                        style={{
                          padding: '1rem 1.15rem',
                          cursor: 'pointer',
                          borderColor: isActive ? flavor.accentColors[0] : 'rgba(255,255,255,0.08)',
                          background: isActive ? 'var(--surface)' : 'rgba(255,255,255,0.02)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                          <span
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              color: flavor.accentColors[0],
                              fontVariantNumeric: 'tabular-nums',
                              flexShrink: 0,
                            }}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <h3 className="font-display" style={{ margin: 0, fontSize: '1rem' }}>
                              {flavor.displayName}
                            </h3>
                            <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--fg-muted)' }}>
                              {flavor.tasteProfile.heatLevel} · {flavor.netWeights[0]}
                            </p>
                          </div>
                        </div>
                        <span
                          style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '999px',
                            background: `linear-gradient(135deg, ${flavor.accentColors[0]}, ${flavor.accentColors[1]})`,
                            flexShrink: 0,
                          }}
                        />
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <style>{`
            .universe-layout {
              display: grid;
              grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
              gap: 2rem;
              align-items: start;
            }
            .universe-stage-col {
              position: sticky;
              top: 84px;
            }
            @media (max-width: 960px) {
              .universe-layout {
                grid-template-columns: 1fr;
              }
              .universe-stage-col {
                position: static;
              }
            }
          `}</style>
        </section>

        {/* F. Texture / Crunch Micro-World */}
        <CrunchMicroWorld
          theme={selectedFlavor.backgroundLighting}
          dpr={dpr}
          particleCount={particleCount}
          reducedMotion={reducedMotion}
        />

        {/* G. Flavour Comparison & Asset Verification Audit */}
        <ComparisonGallery
          selectedFlavor={selectedFlavor}
          onSelectFlavor={(f) => handleSelectFlavor(f, true)}
        />
      </main>

      {/* H. Final Product Hero & Legal Disclaimer */}
      <FinalHero flavor={selectedFlavor} onOpenRetailer={() => setRetailerOpen(true)} />

      <RetailerModal
        open={retailerOpen}
        onClose={() => setRetailerOpen(false)}
        flavorName={selectedFlavor.displayName}
      />
    </div>
  );
}

export default App;
