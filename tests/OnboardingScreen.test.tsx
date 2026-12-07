import { fireEvent, render, screen } from '@testing-library/react-native';
import { OnboardingScreen } from '../src/features/onboarding/OnboardingScreen';
import { useFoundation } from '../src/core/database/FoundationProvider';

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock('../src/core/database/FoundationProvider', () => ({
  useFoundation: jest.fn(),
}));
jest.mock('../src/core/audio/AudioProvider', () => ({
  useAudio: () => ({ manager: { stop: jest.fn() } }),
}));
jest.mock('../src/design-system/AudioButton', () => ({
  AudioButton: () => null,
}));
jest.mock(
  'react-native-safe-area-context',
  () => jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

const useFoundationMock = jest.mocked(useFoundation);
test('profile choice is submitted by symbol with the next action', async () => {
  const advance = jest.fn().mockResolvedValue(undefined);
  useFoundationMock.mockReturnValue({
    profile: {
      id: 'local-profile',
      icon: 'sun',
      stage: 'profile',
      autoplay: false,
    },
    busy: false,
    error: null,
    advance,
    clearError: jest.fn(),
    restart: jest.fn(),
    setAutoplay: jest.fn(),
  });
  await render(<OnboardingScreen />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Casa' }));
  await fireEvent.press(
    screen.getByRole('button', { name: 'Guardar meu símbolo' }),
  );
  expect(advance).toHaveBeenCalledWith('house');
});
test('write failure keeps retry accessible and explains that choice was not saved', async () => {
  useFoundationMock.mockReturnValue({
    profile: {
      id: 'local-profile',
      icon: 'sun',
      stage: 'welcome',
      autoplay: false,
    },
    busy: false,
    error: 'Não conseguimos guardar sua escolha. Tente novamente.',
    advance: jest.fn(),
    clearError: jest.fn(),
    restart: jest.fn(),
    setAutoplay: jest.fn(),
  });
  await render(<OnboardingScreen />);
  expect(
    screen.getByText('Não conseguimos guardar sua escolha. Tente novamente.'),
  ).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Vamos começar' })).toBeEnabled();
});
