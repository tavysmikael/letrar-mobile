import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type PropsWithChildren,
} from 'react';
import { AccessibilityInfo, AppState } from 'react-native';
import { AudioManager } from './audio-manager';
import { bundledAudio } from './bundled-audio';
import { expoAudioBackend } from './expo-audio-backend';

const AudioContext = createContext<AudioManager | null>(null);
export function AudioProvider({ children }: PropsWithChildren) {
  const [manager] = useState(
    () => new AudioManager(expoAudioBackend, bundledAudio),
  );
  useEffect(() => {
    const app = AppState.addEventListener('change', (state) => {
      if (state !== 'active') manager.stop();
    });
    const screenReader = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      () => manager.stop(),
    );
    return () => {
      app.remove();
      screenReader.remove();
      manager.stop();
    };
  }, [manager]);
  return (
    <AudioContext.Provider value={manager}>{children}</AudioContext.Provider>
  );
}
export function useAudio() {
  const manager = useContext(AudioContext);
  if (!manager) throw new Error('AudioProvider is required');
  const state = useSyncExternalStore(
    manager.subscribe,
    manager.getSnapshot,
    manager.getSnapshot,
  );
  return { manager, state };
}
