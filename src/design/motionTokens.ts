export const MOTION_TOKENS = {
  cinematicDurationSec: 8.0,
  totalFrames: 238,
  fps: 29.75,
  easings: {
    cinematicOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
    tactilePress: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    colorTransition: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  durations: {
    micro: 0.22,
    sectionReveal: 0.75,
    themeShift: 0.85,
  },
  choreography: [
    {
      id: 'spin',
      startSec: 0,
      endSec: 2,
      label: '01 · 360° Macro Spin',
      description: 'Single golden masala ridged chip completes one 360° vertical-axis rotation in 85mm macro framing.',
    },
    {
      id: 'entry',
      startSec: 2,
      endSec: 4,
      label: '02 · Packet Entry',
      description: '50mm product camera tracks the chip as the soft-foil top seal flexes open for clean entry.',
    },
    {
      id: 'shake',
      startSec: 4,
      endSec: 6,
      label: '03 · Double Crinkle Shake',
      description: 'Top seal closes and the packet performs two distinct side-to-side shakes: CRICK! CRICK!',
    },
    {
      id: 'hero',
      startSec: 6,
      endSec: 8,
      label: '04 · Stable Hero Lock',
      description: 'Camera dollies out to the balanced front hero shot under warm amber & masala rim lighting.',
    },
  ],
} as const;
