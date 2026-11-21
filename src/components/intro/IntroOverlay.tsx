import IntroPlayer from "./IntroPlayer";

/**
 * Logo intro for the home page: the Blender-rendered mark assembles, then the wordmark rises in.
 * Whether it plays is decided in <head> by ./boot.ts (see the root layout).
 */
export default function IntroOverlay() {
  return <IntroPlayer />;
}
