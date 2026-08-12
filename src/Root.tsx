import "./index.css";
import {Composition} from 'remotion';
import {BabyGenerator} from './Composition';
import {babyGeneratorSchema, videoConfig} from './video-config';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BabyGenerator"
      component={BabyGenerator}
      durationInFrames={480}
      fps={30}
      width={512}
      height={910}
      schema={babyGeneratorSchema}
      defaultProps={videoConfig}
    />
  );
};
