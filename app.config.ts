import type { ExpoConfig } from 'expo/config';
import brand from './src/core/configuration/brand.json';

const config: ExpoConfig = {
  name: brand.name,
  slug: brand.slug,
  scheme: brand.scheme,
  version: brand.version,
  orientation: 'default',
  userInterfaceStyle: 'light',
  platforms: ['android', 'ios'],
  plugins: [
    'expo-router',
    'expo-sqlite',
    'expo-asset',
    [
      'expo-audio',
      {
        microphonePermission: false,
        recordAudioAndroid: false,
        enableBackgroundRecording: false,
        enableBackgroundPlayback: false,
      },
    ],
  ],
  ios: { supportsTablet: true, bundleIdentifier: 'com.tavysmikael.letrar' },
  android: {
    package: 'com.tavysmikael.letrar',
    allowBackup: false,
    blockedPermissions: [
      'android.permission.RECORD_AUDIO',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.VIBRATE',
    ],
  },
  updates: { enabled: false },
};

export default config;
