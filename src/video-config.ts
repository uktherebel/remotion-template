import {zColor} from '@remotion/zod-types';
import {z} from 'zod';

export const babyGeneratorSchema = z.object({
  assets: z.object({
    parentA: z.string(),
    parentB: z.string(),
    babyNeutral: z.string(),
    babyMom: z.string(),
    babyDad: z.string(),
    leftHand: z.string(),
    rightHand: z.string(),
    sliderIcon: z.string(),
    appIcon: z.string(),
    googlePlayBadge: z.string(),
    appStoreBadge: z.string(),
    leftArrow: z.string(),
    rightArrow: z.string(),
    audio: z.string(),
  }),
  copy: z.object({
    similarityLabel: z.string(),
    ctaTitle: z.string(),
    ctaButton: z.string(),
  }),
  colors: z.object({
    background: zColor(),
    ctaTop: zColor(),
    ctaMiddle: zColor(),
    ctaBottom: zColor(),
    ctaButtonTop: zColor(),
    ctaButtonBottom: zColor(),
  }),
  timing: z.object({
    sliderStartSeconds: z.number().min(0),
    sliderMoveSeconds: z.number().positive(),
    resultHoldSeconds: z.number().positive(),
    ctaStartSeconds: z.number().min(0).max(16),
  }),
  babyCropY: z.object({
    neutral: z.number().min(0).max(100),
    mom: z.number().min(0).max(100),
    dad: z.number().min(0).max(100),
  }),
});

export type BabyGeneratorProps = z.infer<typeof babyGeneratorSchema>;

// This is the only file that needs changing for a new couple.
export const videoConfig: BabyGeneratorProps = {
  assets: {
    parentA: 'assets/parent-mom.jpg',
    parentB: 'assets/parent-dad.jpg',
    babyNeutral: 'assets/baby-neutral.jpg',
    babyMom: 'assets/baby-mom.jpg',
    babyDad: 'assets/baby-dad.jpg',
    leftHand: 'assets/hand-left.png',
    rightHand: 'assets/hand-right.png',
    sliderIcon: 'assets/baby-marker.png',
    appIcon: 'assets/cta-family.png',
    googlePlayBadge: '',
    appStoreBadge: '',
    leftArrow: '',
    rightArrow: '',
    audio: 'assets/reference-audio.wav',
  },
  copy: {
    similarityLabel: 'Parents&Baby Similarity',
    ctaTitle: 'AI BABY GENERATOR',
    ctaButton: 'Download Now!',
  },
  colors: {
    background: '#000000',
    ctaTop: '#3155f7',
    ctaMiddle: '#b739de',
    ctaBottom: '#f31479',
    ctaButtonTop: '#3159ff',
    ctaButtonBottom: '#2036c9',
  },
  timing: {
    sliderStartSeconds: 2.033,
    sliderMoveSeconds: 0.45,
    resultHoldSeconds: 1.05,
    ctaStartSeconds: 10.833,
  },
  babyCropY: {
    neutral: 9,
    mom: 8,
    dad: 5,
  },
};
