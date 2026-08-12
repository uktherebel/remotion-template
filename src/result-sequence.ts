import {Easing, interpolate} from 'remotion';
import type {BabyGeneratorProps} from './video-config';

export type BabyResult = 'neutral' | 'mom' | 'dad';
export type SliderPosition = 'left' | 'center' | 'right';

export const RESULT_SEQUENCE: ReadonlyArray<{position: SliderPosition; baby: BabyResult}> = [
  {position: 'center', baby: 'neutral'},
  {position: 'left', baby: 'mom'},
  {position: 'right', baby: 'dad'},
  {position: 'center', baby: 'neutral'},
  {position: 'left', baby: 'mom'},
  {position: 'right', baby: 'dad'},
  {position: 'center', baby: 'neutral'},
];

const POSITION_X: Record<SliderPosition, number> = {left: 87, center: 256, right: 427};

export const getResultState = (
  frame: number,
  timing: BabyGeneratorProps['timing'],
  fps: number,
) => {
  const start = timing.sliderStartSeconds * fps;
  const move = timing.sliderMoveSeconds * fps;
  const hold = timing.resultHoldSeconds * fps;
  let activeIndex = 0;

  for (let index = 0; index < RESULT_SEQUENCE.length - 1; index++) {
    const moveStart = start + index * (move + hold);
    const moveEnd = moveStart + move;

    if (frame < moveStart) {
      activeIndex = index;
      break;
    }

    if (frame <= moveEnd) {
      const progress = interpolate(frame, [moveStart, moveEnd], [0, 1], {
        easing: Easing.bezier(0.5, 0, 0.18, 1),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const from = RESULT_SEQUENCE[index];
      const to = RESULT_SEQUENCE[index + 1];
      const weights: Record<BabyResult, number> = {neutral: 0, mom: 0, dad: 0};
      weights[from.baby] += 1 - progress;
      weights[to.baby] += progress;
      return {
        markerX: POSITION_X[from.position] + (POSITION_X[to.position] - POSITION_X[from.position]) * progress,
        weights,
      };
    }

    activeIndex = index + 1;
  }

  const active = RESULT_SEQUENCE[activeIndex];
  return {
    markerX: POSITION_X[active.position],
    weights: {
      neutral: active.baby === 'neutral' ? 1 : 0,
      mom: active.baby === 'mom' ? 1 : 0,
      dad: active.baby === 'dad' ? 1 : 0,
    },
  };
};
