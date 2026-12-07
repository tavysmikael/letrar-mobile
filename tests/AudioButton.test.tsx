import { AccessibilityInfo } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { AudioButton } from '../src/design-system/AudioButton';
import { useAudio } from '../src/core/audio/AudioProvider';

jest.mock('../src/core/audio/AudioProvider', () => ({ useAudio: jest.fn() }));

function setup() {
  const play = jest.fn().mockResolvedValue(undefined);
  const stop = jest.fn();
  const manager = { play, stop } as unknown as ReturnType<
    typeof useAudio
  >['manager'];
  jest.mocked(useAudio).mockReturnValue({
    manager,
    state: { status: 'idle', id: null, error: null },
  });
  return { play, stop };
}
test('screen reader suppresses autoplay while keeping manual listening available', async () => {
  const { play } = setup();
  jest
    .spyOn(AccessibilityInfo, 'isScreenReaderEnabled')
    .mockResolvedValue(true);
  await render(<AudioButton instructionId="onboarding-welcome" autoplay />);
  expect(play).not.toHaveBeenCalled();
  await fireEvent.press(
    screen.getByRole('button', { name: 'Ouvir orientação' }),
  );
  expect(play).toHaveBeenCalledWith('onboarding-welcome');
});
test('failed screen-reader query keeps narration manual and explains the fallback', async () => {
  const { play } = setup();
  jest
    .spyOn(AccessibilityInfo, 'isScreenReaderEnabled')
    .mockRejectedValue(new Error('Native service unavailable'));
  await render(<AudioButton instructionId="onboarding-welcome" autoplay />);
  expect(
    await screen.findByText('Para ouvir a orientação, toque no botão de som.'),
  ).toBeTruthy();
  expect(play).not.toHaveBeenCalled();
});
