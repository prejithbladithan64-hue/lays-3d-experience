import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { VideoSequenceController } from '../cinematic/VideoSequenceController';
import { MOTION_TOKENS } from '../design/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface HeroCinematicProps {
  sequenceController: VideoSequenceController;
  reducedMotion: boolean;
}

export function HeroCinematic({ sequenceController, reducedMotion }: HeroCinematicProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bridgeRef = useRef<HTMLDivElement>(null);

  // Automatic, continuous, seamless loop — completely independent of scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Preload initial frames silently in background
    void sequenceController.preloadInitial(() => {});

    if (reducedMotion) {
      void sequenceController.loadFrame(238).then(() => {
        if (canvasRef.current) {
          sequenceController.drawProgressToCanvas(canvasRef.current, 1);
        }
      });
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsedMs = 0;
    const cycleMs = MOTION_TOKENS.cinematicDurationSec * 1000;

    const tick = (now: number) => {
      const dt = Math.min(100, Math.max(0, now - lastTime));
      lastTime = now;
      elapsedMs = (elapsedMs + dt) % cycleMs;
      const progress = elapsedMs / cycleMs;

      if (canvasRef.current) {
        sequenceController.drawProgressToCanvas(canvasRef.current, progress);
      }

      // Seamless loop bridge: gentle warm studio glow dissolve at cycle boundary (0.94..1.0 and 0.0..0.06)
      if (bridgeRef.current) {
        let bridgeOpacity = 0;
        if (progress > 0.94) {
          bridgeOpacity = ((progress - 0.94) / 0.06) * 0.42;
        } else if (progress < 0.06) {
          bridgeOpacity = ((0.06 - progress) / 0.06) * 0.42;
        }
        bridgeRef.current.style.opacity = String(bridgeOpacity.toFixed(3));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [sequenceController, reducedMotion]);

  // Scroll-linked parallax on hero typography ONLY (never scrubs or pauses the video)
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !copyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        copyRef.current,
        { y: 0, opacity: 1 },
        {
          y: -54,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero-cinematic"
      ref={sectionRef}
      aria-label="Lay's India's Magic Masala Opening Studio"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: '580px',
        width: '100%',
        overflow: 'hidden',
        background: '#060509',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      {/* Automatic continuous looping frame-sequence canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />

      {/* Seamless loop bridge glow */}
      <div
        ref={bridgeRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          background: 'radial-gradient(circle at 50% 48%, rgba(232,122,30,0.45), rgba(6,5,9,0.92) 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Editorial vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,5,9,0.52) 0%, rgba(6,5,9,0.04) 38%, rgba(6,5,9,0.14) 68%, rgba(6,5,9,0.92) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Clean Hero Typography & Scroll Cue (No playback controls, no duration labels) */}
      <div
        ref={copyRef}
        className="container"
        style={{
          position: 'relative',
          zIndex: 10,
          paddingBottom: 'clamp(1.75rem, 5vh, 3.5rem)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
        }}
      >
        <div style={{ maxWidth: '620px' }}>
          <p className="eyebrow" style={{ margin: '0 0 0.55rem' }}>
            India&apos;s Magic Masala · 3D Flavour Universe
          </p>
          <h1 className="hero-title" style={{ margin: '0 0 0.75rem' }}>
            One Chip.
            <br />
            Pure Masala Crunch.
          </h1>
          <p className="body-lead" style={{ margin: 0, maxWidth: '480px' }}>
            Explore eleven verified Lay&apos;s India flavours and product families—each rendered in its own interactive
            3D studio environment.
          </p>
        </div>

        <a
          href="#flavour-universe"
          className="btn-ghost"
          style={{
            background: 'rgba(6, 5, 9, 0.55)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span>Explore 3D Flavour Worlds</span>
          <ChevronDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
