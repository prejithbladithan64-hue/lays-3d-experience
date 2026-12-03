import { MOTION_TOKENS } from '../design/motionTokens';

export interface ChoreographyState {
  progress: number;
  timeSec: number;
  frameIndex: number;
  phaseIndex: number;
  phaseLabel: string;
  phaseDescription: string;
}

export function getChoreographyState(progress01: number): ChoreographyState {
  const progress = Math.max(0, Math.min(1, progress01));
  const timeSec = progress * MOTION_TOKENS.cinematicDurationSec;
  const frameIndex = Math.max(
    1,
    Math.min(MOTION_TOKENS.totalFrames, Math.round(1 + progress * (MOTION_TOKENS.totalFrames - 1)))
  );

  let phaseIndex = 0;
  for (let i = 0; i < MOTION_TOKENS.choreography.length; i++) {
    const seg = MOTION_TOKENS.choreography[i];
    if (timeSec >= seg.startSec && (timeSec < seg.endSec || i === MOTION_TOKENS.choreography.length - 1)) {
      phaseIndex = i;
      break;
    }
  }

  const active = MOTION_TOKENS.choreography[phaseIndex];
  return {
    progress,
    timeSec,
    frameIndex,
    phaseIndex,
    phaseLabel: active.label,
    phaseDescription: active.description,
  };
}
