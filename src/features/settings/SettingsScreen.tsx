import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { useFoundation } from '../../core/database/FoundationProvider';
import { useAudio } from '../../core/audio/AudioProvider';
import { AudioButton } from '../../design-system/AudioButton';
import { Button } from '../../design-system/Button';
import { FeedbackPanel } from '../../design-system/FeedbackPanel';
import { ScreenContainer } from '../../design-system/ScreenContainer';
import { tokens } from '../../design-system/tokens';
import { ptBR } from '../../i18n/pt-BR';

export function SettingsScreen() {
  const { profile, busy, error, setAutoplay, restart } = useFoundation();
  const { manager } = useAudio();
  const router = useRouter();
  return (
    <ScreenContainer>
      <Button
        label={ptBR.settings.back}
        icon="←"
        secondary
        onPress={() => {
          manager.stop();
          router.replace('/');
        }}
      />
      <Text accessibilityRole="header" style={styles.title}>
        {ptBR.settings.title}
      </Text>
      <AudioButton instructionId="settings-help" autoplay={profile.autoplay} />
      <Button
        label={ptBR.settings.autoplay}
        hint={ptBR.settings.autoplayHint}
        icon={profile.autoplay ? '✓' : '○'}
        role="switch"
        checked={profile.autoplay}
        secondary
        disabled={busy}
        onPress={() => void setAutoplay(!profile.autoplay)}
      />
      <Text style={styles.text}>{ptBR.settings.autoplayHint}</Text>
      {error ? <FeedbackPanel message={error} /> : null}
      <Button
        label={ptBR.settings.tutorial}
        icon="↻"
        secondary
        disabled={busy}
        onPress={() => {
          manager.stop();
          void restart();
        }}
      />
      {profile.stage !== 'ready' ? (
        <Button
          label={ptBR.common.continue}
          icon="→"
          onPress={() => router.replace('/')}
        />
      ) : null}
      <Text style={styles.text}>{ptBR.settings.privacy}</Text>
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 36, fontWeight: '700', color: tokens.colors.text },
  text: { fontSize: 20, lineHeight: 30, color: tokens.colors.muted },
});
