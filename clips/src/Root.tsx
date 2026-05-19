import { Composition } from 'remotion';
import { ApiCall } from './compositions/ApiCall';
import { ContextWindow } from './compositions/ContextWindow';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ApiCall"
        component={ApiCall}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ContextWindow"
        component={ContextWindow}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
