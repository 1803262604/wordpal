import {Composition, Folder} from 'remotion';
import {WordPalCyberPromo, wordPalCyberPromoDefaults} from './WordPalCyberPromo';

export const RemotionRoot = () => {
  return (
    <Folder name="WordPal">
      <Composition
        id="WordPalCyberPromo"
        component={WordPalCyberPromo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={wordPalCyberPromoDefaults}
      />
    </Folder>
  );
};
