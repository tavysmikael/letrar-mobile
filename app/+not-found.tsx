import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/design-system/ScreenContainer';
import { Button } from '../src/design-system/Button';
import { ptBR } from '../src/i18n/pt-BR';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <ScreenContainer>
      <Button
        label={ptBR.settings.back}
        icon="←"
        onPress={() => router.replace('/')}
      />
    </ScreenContainer>
  );
}
