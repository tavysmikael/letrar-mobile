import { ActivityIndicator, Text, StyleSheet } from 'react-native';
import { Button } from './Button';
import { AudioButton } from './AudioButton';
import { FeedbackPanel } from './FeedbackPanel';
import { ScreenContainer } from './ScreenContainer';
import { tokens } from './tokens';
import { ptBR } from '../i18n/pt-BR';

export function StatusScreen({
  error,
  retry,
}: {
  error?: string;
  retry?: () => void;
}) {
  return (
    <ScreenContainer>
      {error ? (
        <>
          <Text accessibilityRole="header" style={styles.title}>
            {ptBR.common.errorTitle}
          </Text>
          <FeedbackPanel message={error} />
          <AudioButton instructionId="error-retry" />
          {retry ? (
            <Button label={ptBR.common.retry} onPress={retry} icon="↻" />
          ) : null}
        </>
      ) : (
        <>
          <ActivityIndicator size="large" color={tokens.colors.primary} />
          <Text style={styles.title}>{ptBR.common.loading}</Text>
        </>
      )}
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 28, color: tokens.colors.text },
});
