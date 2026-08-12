import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {getResultState} from './result-sequence';
import type {BabyGeneratorProps} from './video-config';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const ease = Easing.bezier(0.22, 0.78, 0.2, 1);
const asset = (src: string) => src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')
  ? src
  : staticFile(src.replace(/^\//, ''));

const Portrait: React.FC<{src: string; left: number}> = ({src, left}) => (
  <div style={{position: 'absolute', zIndex: 10, left, top: 168, width: 146, height: 146, borderRadius: '50%', overflow: 'hidden', border: '4px solid white', background: '#ddd'}}>
    <Img src={asset(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%'}} />
  </div>
);

const Header: React.FC<{markerX: number; props: BabyGeneratorProps}> = ({markerX, props}) => (
  <>
    <Portrait src={props.assets.parentA} left={55} />
    <Portrait src={props.assets.parentB} left={311} />
    <div style={{position: 'absolute', zIndex: 10, top: 198, left: 216, width: 80, textAlign: 'center', fontSize: 82, lineHeight: 1, color: 'white', fontWeight: 300, textShadow: '0 0 18px rgba(255,255,255,.72)'}}>+</div>
    <div style={{position: 'absolute', zIndex: 10, left: 15, top: 350, width: 482, height: 9, borderRadius: 99, background: 'white'}} />
    <Img src={asset(props.assets.sliderIcon)} style={{position: 'absolute', zIndex: 11, left: markerX - 29, top: 320, width: 58, height: 58, objectFit: 'contain', filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.2))'}} />
    <div style={{position: 'absolute', zIndex: 10, top: 384, left: 0, width: 512, textAlign: 'center', color: 'white', fontSize: 21, lineHeight: '26px', fontWeight: 800, letterSpacing: -0.4}}>{props.copy.similarityLabel}</div>
  </>
);

const ParentMix: React.FC<{props: BabyGeneratorProps}> = ({props}) => {
  const frame = useCurrentFrame();
  const parentOpacity = interpolate(frame, [33, 45], [1, 0], clamp);
  const panelLeft = interpolate(frame, [0, 9, 12, 18, 24, 30], [0, 0, 45, 83, 114, 127], {...clamp, easing: ease});
  const panelWidth = interpolate(frame, [0, 9, 12, 18, 24, 30], [512, 512, 423, 347, 284, 258], {...clamp, easing: ease});
  const baseWidth = interpolate(frame, [0, 9, 18, 30], [50, 50, 58, 64], {...clamp, easing: ease});
  const baseOpacity = interpolate(frame, [9, 30], [1, 0.48], clamp);
  const blendOpacity = interpolate(frame, [9, 18, 30], [0, 0.2, 0.38], clamp);
  const handWidth = 330;
  const handHeight = 495;
  const handTop = interpolate(frame, [0, 9, 12, 18, 24, 30, 33, 36, 39, 42, 45], [493, 493, 501, 506, 508, 518, 526, 645, 765, 865, 955], {...clamp, easing: ease});
  return (
    <>
      <div style={{position: 'absolute', zIndex: 2, opacity: parentOpacity, overflow: 'hidden', left: panelLeft, top: 412, width: panelWidth, height: 295, background: '#cfd0d0'}}>
        <Img src={asset(props.assets.parentA)} style={{position: 'absolute', width: `${baseWidth}%`, height: '100%', left: 0, objectFit: 'cover', objectPosition: '52% 20%', opacity: baseOpacity}} />
        <Img src={asset(props.assets.parentB)} style={{position: 'absolute', width: `${baseWidth}%`, height: '100%', right: 0, objectFit: 'cover', objectPosition: '49% 18%', opacity: baseOpacity}} />
        <Img src={asset(props.assets.parentA)} style={{position: 'absolute', width: '76%', height: '100%', left: '12%', objectFit: 'cover', objectPosition: '52% 18%', opacity: blendOpacity, filter: `blur(${interpolate(frame, [9, 18, 30], [8, 2, 0], clamp)}px)`}} />
        <Img src={asset(props.assets.parentB)} style={{position: 'absolute', width: '76%', height: '100%', left: '12%', objectFit: 'cover', objectPosition: '49% 18%', opacity: blendOpacity, filter: `blur(${interpolate(frame, [9, 18, 30], [8, 2, 0], clamp)}px)`}} />
      </div>
      <Img src={asset(props.assets.leftHand)} style={{position: 'absolute', zIndex: 3, width: handWidth, height: handHeight, left: interpolate(frame, [0, 9, 12, 18, 24, 30, 33, 36, 39, 42, 45], [-100, -100, -55, -18, 12, 25, 14, -17, -55, -87, -111], {...clamp, easing: ease}), top: handTop}} />
      <Img src={asset(props.assets.rightHand)} style={{position: 'absolute', zIndex: 3, width: handWidth, height: handHeight, left: interpolate(frame, [0, 9, 12, 18, 24, 30, 33, 36, 39, 42, 45], [282, 282, 242, 211, 187, 179, 194, 212, 244, 273, 299], {...clamp, easing: ease}), top: handTop}} />
    </>
  );
};

const BabyResults: React.FC<{props: BabyGeneratorProps; weights: ReturnType<typeof getResultState>['weights']}> = ({props, weights}) => {
  const frame = useCurrentFrame();
  const shared = {position: 'absolute' as const, zIndex: 1, left: interpolate(frame, [30, 33, 36, 39, 42, 45], [127, 97, 73, 44, 19, 9], {...clamp, easing: ease}), top: interpolate(frame, [30, 33, 36, 39, 42, 45], [412, 392, 396, 402, 406, 407], {...clamp, easing: ease}), width: interpolate(frame, [30, 33, 36, 39, 42, 45], [258, 318, 366, 424, 474, 494], {...clamp, easing: ease}), height: interpolate(frame, [30, 33, 36, 39, 42, 45], [182, 224, 260, 299, 336, 351], {...clamp, easing: ease}), borderRadius: interpolate(frame, [30, 45], [10, 16], clamp), objectFit: 'cover' as const, boxShadow: '0 0 0 1px rgba(255,255,255,.1)'};
  const introOpacity = interpolate(frame, [30, 45], [0, 1], clamp);
  return (
    <div>
      <div style={{...shared, background: '#cfd0d0', opacity: interpolate(frame, [30, 33, 39, 45], [0, 1, 1, 0], clamp)}} />
      <Img src={asset(props.assets.babyNeutral)} style={{...shared, objectPosition: `50% ${props.babyCropY.neutral}%`, opacity: introOpacity * weights.neutral}} />
      <Img src={asset(props.assets.babyMom)} style={{...shared, objectPosition: `50% ${props.babyCropY.mom}%`, opacity: introOpacity * weights.mom}} />
      <Img src={asset(props.assets.babyDad)} style={{...shared, objectPosition: `50% ${props.babyCropY.dad}%`, opacity: introOpacity * weights.dad}} />
    </div>
  );
};

const SimilarityScene: React.FC<{props: BabyGeneratorProps}> = ({props}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const resultState = getResultState(frame, props.timing, fps);
  return <AbsoluteFill style={{backgroundColor: props.colors.background, fontFamily: 'Arial, Helvetica, sans-serif'}}><ParentMix props={props} /><BabyResults props={props} weights={resultState.weights} /><Header markerX={resultState.markerX} props={props} /></AbsoluteFill>;
};

const pop = (frame: number, start: number, duration = 12) => interpolate(frame, [start, start + duration], [0, 1], {easing: Easing.out(Easing.back(1.5)), ...clamp});

const StoreBadge: React.FC<{left: number; width: number; type: 'play' | 'apple'; frame: number; src: string}> = ({left, width, type, frame, src}) => src ? (
  <Img src={asset(src)} style={{position: 'absolute', left, top: 738, width, height: 52, objectFit: 'contain', opacity: interpolate(frame, [73, 91], [0, 1], clamp), translate: `0 ${interpolate(frame, [73, 91], [16, 0], {...clamp, easing: ease})}px`}} />
) : (
  <div style={{position: 'absolute', left, top: 738, width, height: 52, borderRadius: 7, background: '#050505', color: 'white', display: 'flex', alignItems: 'center', padding: '5px 10px', opacity: interpolate(frame, [73, 91], [0, 1], clamp), translate: `0 ${interpolate(frame, [73, 91], [16, 0], {...clamp, easing: ease})}px`}}>
    <div style={{fontSize: type === 'apple' ? 30 : 27, width: 35, lineHeight: 1}}>{type === 'apple' ? '●' : '▶'}</div>
    <div><div style={{fontSize: 9, lineHeight: '10px'}}>{type === 'apple' ? 'Download on the' : 'GET IT ON'}</div><div style={{fontSize: type === 'apple' ? 19 : 20, lineHeight: '22px', whiteSpace: 'nowrap'}}>{type === 'apple' ? 'App Store' : 'Google Play'}</div></div>
  </div>
);

const Arrow: React.FC<{src: string; side: 'left' | 'right'; frame: number}> = ({src, side, frame}) => src ? (
  <Img src={asset(src)} style={{position: 'absolute', [side]: 120, top: 438, width: 58, height: 58, objectFit: 'contain', opacity: interpolate(frame, [45, 55], [0, 1], clamp)}} />
) : (
  <div style={{position: 'absolute', [side]: 120, top: 438, color: 'white', fontSize: 58, rotate: side === 'left' ? '8deg' : '-8deg', opacity: interpolate(frame, [45, 55], [0, 1], clamp)}}>{side === 'left' ? '↘' : '↙'}</div>
);

const CTA: React.FC<{props: BabyGeneratorProps}> = ({props}) => {
  const frame = useCurrentFrame();
  const wipe = frame <= 5
    ? interpolate(frame, [0, 5], [210, 430], {easing: ease, ...clamp})
    : interpolate(frame, [5, 10], [430, 1450], {easing: ease, ...clamp});
  return (
    <AbsoluteFill style={{overflow: 'hidden', fontFamily: 'Arial, Helvetica, sans-serif'}}>
      <div style={{position: 'absolute', left: 256 - wipe / 2, top: 590 - wipe / 2, width: wipe, height: wipe, borderRadius: '50%', background: props.colors.ctaTop, filter: 'drop-shadow(0 0 10px rgba(52,72,244,.7))'}} />
      <div style={{position: 'absolute', left: 256 - wipe / 2, top: 326 - wipe / 2, width: wipe, height: wipe, borderRadius: '50%', background: props.colors.ctaBottom, filter: 'drop-shadow(0 0 10px rgba(227,22,121,.7))'}} />
      <div style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [7, 11], [0, 1], clamp), background: `linear-gradient(180deg,${props.colors.ctaTop} 0%,${props.colors.ctaTop} 28%,${props.colors.ctaMiddle} 66%,${props.colors.ctaBottom} 100%)`}} />
      <Img src={asset(props.assets.appIcon)} style={{position: 'absolute', left: 196, top: 124, width: 120, height: 120, borderRadius: 22, scale: pop(frame, 10, 18), boxShadow: '0 4px 16px rgba(0,0,0,.18)'}} />
      <div style={{position: 'absolute', top: 262, left: 0, width: 512, textAlign: 'center', color: 'white', fontSize: 38, fontWeight: 900, letterSpacing: -0.6, opacity: interpolate(frame, [13, 22], [0, 1], clamp), translate: `${interpolate(frame, [13, 22], [-28, 0], {...clamp, easing: ease})}px 0`, whiteSpace: 'nowrap'}}>{props.copy.ctaTitle}</div>
      <div style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [23, 40], [0, 1], clamp), scale: pop(frame, 23, 17)}}>
        <div style={{position: 'absolute', left: 78, top: 315, width: 124, height: 124, borderRadius: '50%', overflow: 'hidden', border: '3px solid white'}}><Img src={asset(props.assets.parentA)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}} /></div>
        <div style={{position: 'absolute', left: 307, top: 315, width: 124, height: 124, borderRadius: '50%', overflow: 'hidden', border: '3px solid white'}}><Img src={asset(props.assets.parentB)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} /></div>
        <div style={{position: 'absolute', left: 216, top: 326, width: 80, textAlign: 'center', color: 'white', fontSize: 82, lineHeight: 1, fontWeight: 300, textShadow: '0 0 16px rgba(255,255,255,.7)'}}>+</div>
      </div>
      <Arrow src={props.assets.leftArrow} side="left" frame={frame} />
      <Arrow src={props.assets.rightArrow} side="right" frame={frame} />
      <div style={{position: 'absolute', left: 184, top: 443, width: 144, height: 222, borderRadius: 19, overflow: 'hidden', border: '3px solid rgba(255,255,255,.8)', scale: interpolate(frame, [44, 56, 75], [0, 1, 0.86], {easing: [Easing.out(Easing.back(1.5)), ease], ...clamp}), transformOrigin: '50% 0%', boxShadow: '0 0 8px rgba(255,255,255,.55)'}}><Img src={asset(props.assets.babyNeutral)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${props.babyCropY.neutral}%`}} /></div>
      <div style={{position: 'absolute', left: 90, top: 656, width: 332, height: 63, borderRadius: 11, background: `linear-gradient(180deg,${props.colors.ctaButtonTop},${props.colors.ctaButtonBottom})`, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, boxShadow: '0 5px 0 rgba(21,32,126,.65)', scale: pop(frame, 64, 14)}}>{props.copy.ctaButton}</div>
      <StoreBadge left={90} width={175} type="play" frame={frame} src={props.assets.googlePlayBadge} />
      <StoreBadge left={281} width={141} type="apple" frame={frame} src={props.assets.appStoreBadge} />
    </AbsoluteFill>
  );
};

export const BabyGenerator: React.FC<BabyGeneratorProps> = (props) => {
  const {fps, durationInFrames} = useVideoConfig();
  const ctaStartFrame = Math.round(props.timing.ctaStartSeconds * fps);
  return (
    <AbsoluteFill style={{backgroundColor: props.colors.background}}>
      <SimilarityScene props={props} />
      <Sequence from={ctaStartFrame} durationInFrames={durationInFrames - ctaStartFrame} style={{zIndex: 20}}><CTA props={props} /></Sequence>
      <Audio src={asset(props.assets.audio)} />
    </AbsoluteFill>
  );
};
