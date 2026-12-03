import { MOTION_TOKENS } from '../design/motionTokens';
import { assetUrl } from '../utils/assetUrl';

export function getFrameUrl(frameIndex1Based: number): string {
  const clamped = Math.max(1, Math.min(MOTION_TOKENS.totalFrames, Math.round(frameIndex1Based)));
  const padded = String(clamped).padStart(3, '0');
  return assetUrl(`assets/frames/ezgif-frame-${padded}.jpg`);
}

export class VideoSequenceController {
  private cache = new Map<number, HTMLImageElement>();
  private loading = new Set<number>();
  private maxCachedFrames: number;
  private lastDrawnIndex = 1;

  constructor(maxCachedFrames = 52) {
    this.maxCachedFrames = maxCachedFrames;
  }

  public preloadInitial(onProgress: (ratio: number) => void): Promise<void> {
    // Load key anchor frames across the 8s timeline + opening frames for immediate scrubbing
    const anchors = new Set<number>();
    for (let i = 1; i <= 18; i++) anchors.add(i);
    for (let i = 20; i <= MOTION_TOKENS.totalFrames; i += 12) anchors.add(i);
    anchors.add(MOTION_TOKENS.totalFrames);

    const list = Array.from(anchors);
    let completed = 0;

    return new Promise((resolve) => {
      if (list.length === 0) {
        onProgress(1);
        resolve();
        return;
      }

      list.forEach((idx) => {
        this.loadFrame(idx).finally(() => {
          completed += 1;
          onProgress(completed / list.length);
          if (completed >= list.length) {
            resolve();
          }
        });
      });
    });
  }

  public loadFrame(index: number): Promise<HTMLImageElement | null> {
    const clamped = Math.max(1, Math.min(MOTION_TOKENS.totalFrames, Math.round(index)));
    const cached = this.cache.get(clamped);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      return Promise.resolve(cached);
    }
    if (this.loading.has(clamped)) {
      return Promise.resolve(null);
    }

    this.loading.add(clamped);
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(clamped);
      img.onload = () => {
        this.loading.delete(clamped);
        this.cache.set(clamped, img);
        this.evictFarFrames(clamped);
        resolve(img);
      };
      img.onerror = () => {
        this.loading.delete(clamped);
        resolve(null);
      };
    });
  }

  public preloadWindowAround(centerIndex: number, radius = 14): void {
    for (let offset = -radius; offset <= radius; offset++) {
      const idx = centerIndex + offset;
      if (idx >= 1 && idx <= MOTION_TOKENS.totalFrames) {
        if (!this.cache.has(idx) && !this.loading.has(idx)) {
          void this.loadFrame(idx);
        }
      }
    }
  }

  private evictFarFrames(centerIndex: number): void {
    if (this.cache.size <= this.maxCachedFrames) return;
    // Keep frame 1 and frame 238 pinned, evict furthest from centerIndex
    const entries = Array.from(this.cache.keys())
      .filter((k) => k !== 1 && k !== MOTION_TOKENS.totalFrames)
      .sort((a, b) => Math.abs(b - centerIndex) - Math.abs(a - centerIndex));

    while (this.cache.size > this.maxCachedFrames && entries.length > 0) {
      const key = entries.shift();
      if (key !== undefined) {
        this.cache.delete(key);
      }
    }
  }

  public getNearestLoadedFrame(targetIndex: number): HTMLImageElement | null {
    const exact = this.cache.get(targetIndex);
    if (exact && exact.complete && exact.naturalWidth > 0) {
      this.lastDrawnIndex = targetIndex;
      return exact;
    }

    // Search outward for nearest cached frame so scrubbing never flashes blank
    let bestImg: HTMLImageElement | null = null;
    let bestDist = Infinity;
    for (const [idx, img] of this.cache.entries()) {
      if (img.complete && img.naturalWidth > 0) {
        const d = Math.abs(idx - targetIndex);
        if (d < bestDist) {
          bestDist = d;
          bestImg = img;
        }
      }
    }
    return bestImg ?? this.cache.get(this.lastDrawnIndex) ?? null;
  }

  public drawProgressToCanvas(canvas: HTMLCanvasElement, progress01: number): number {
    const clamped = Math.max(0, Math.min(1, progress01));
    const frameIndex = Math.max(
      1,
      Math.min(MOTION_TOKENS.totalFrames, Math.round(1 + clamped * (MOTION_TOKENS.totalFrames - 1)))
    );

    this.preloadWindowAround(frameIndex, 12);
    const img = this.getNearestLoadedFrame(frameIndex);
    if (!img) return frameIndex;

    const ctx = canvas.getContext('2d');
    if (!ctx) return frameIndex;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || 1920;
    const ih = img.naturalHeight || 1080;

    // Cover-fit preserving 16:9 composition
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    return frameIndex;
  }
}
