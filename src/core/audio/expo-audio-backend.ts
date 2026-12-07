import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import type { AudioBackend } from './audio-manager';

export const expoAudioBackend: AudioBackend = {
  configure: () =>
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      allowsRecording: false,
      interruptionMode: 'doNotMix',
    }),
  create(source, onStatus) {
    const player = createAudioPlayer(source, { updateInterval: 250 });
    const subscription = player.addListener(
      'playbackStatusUpdate',
      (status) => {
        onStatus({
          finished: status.didJustFinish,
          error: Boolean(status.error),
        });
      },
    );
    return {
      play: () => player.play(),
      pause: () => player.pause(),
      release: () => {
        subscription.remove();
        player.release();
      },
    };
  },
};
