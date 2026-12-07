import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { Button } from './Button';
import { FeedbackPanel } from './FeedbackPanel';
import { useAudio } from '../core/audio/AudioProvider';
import { ptBR } from '../i18n/pt-BR';

export function AudioButton({
  instructionId,
  autoplay = false,
}: {
  instructionId: string;
  autoplay?: boolean;
}) {
  const { manager, state } = useAudio();
  const [autoplayUnavailable, setAutoplayUnavailable] = useState(false);
  useEffect(() => {
    let active = true;
    if (autoplay) {
      void AccessibilityInfo.isScreenReaderEnabled()
        .then((enabled) => {
          if (active && !enabled) void manager.play(instructionId);
        })
        .catch(() => {
          if (active) setAutoplayUnavailable(true);
        });
    }
    return () => {
      active = false;
      manager.stop();
    };
  }, [instructionId, autoplay, manager]);
  const playing =
    state.id === instructionId &&
    (state.status === 'playing' || state.status === 'loading');
  const error = state.id === instructionId ? state.error : null;
  return (
    <>
      <Button
        label={playing ? ptBR.common.stop : ptBR.common.listen}
        icon={playing ? '■' : '◖))'}
        secondary
        onPress={() => {
          if (playing) manager.stop();
          else void manager.play(instructionId);
        }}
      />
      {error ? (
        <FeedbackPanel
          message={
            error === 'missing'
              ? ptBR.common.audioMissing
              : ptBR.common.audioError
          }
        />
      ) : null}
      {autoplayUnavailable ? (
        <FeedbackPanel message={ptBR.common.autoplayUnavailable} />
      ) : null}
    </>
  );
}
