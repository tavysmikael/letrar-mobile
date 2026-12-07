import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  AccessibilityInfo,
  findNodeHandle,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { brandLabel, symbols } from './presentation';
import { profileIcons, type ProfileIcon } from './domain/onboarding';
import { useFoundation } from '../../core/database/FoundationProvider';
import { useAudio } from '../../core/audio/AudioProvider';
import { bundledAudio } from '../../core/audio/bundled-audio';
import { Button } from '../../design-system/Button';
import { AudioButton } from '../../design-system/AudioButton';
import { FeedbackPanel } from '../../design-system/FeedbackPanel';
import { ScreenContainer } from '../../design-system/ScreenContainer';
import { tokens } from '../../design-system/tokens';
import { ptBR } from '../../i18n/pt-BR';

export function OnboardingScreen() {
  const { profile, busy, error, advance, clearError } = useFoundation();
  const { manager } = useAudio();
  const [icon, setIcon] = useState<ProfileIcon>(profile.icon);
  const router = useRouter();
  const stage = profile.stage;
  const copy = ptBR[stage];
  const heading = useRef<ComponentRef<typeof Text>>(null);
  useEffect(() => {
    const target = findNodeHandle(heading.current);
    if (target) AccessibilityInfo.setAccessibilityFocus(target);
  }, [stage]);
  const instructionId = `onboarding-${stage}`;
  const missingAudio = bundledAudio[instructionId] === undefined;
  return (
    <ScreenContainer>
      <View style={styles.brand}>
        <Text style={styles.brandName}>{brandLabel}</Text>
        <Text style={styles.brandDetail}>APRENDER. TRANSFORMAR.</Text>
      </View>
      <View
        style={styles.progress}
        accessibilityLabel={`Etapa ${['welcome', 'practice', 'profile', 'ready'].indexOf(stage) + 1} de 4`}
      >
        {[0, 1, 2, 3].map((step) => (
          <View
            key={step}
            style={[
              styles.dot,
              step <=
                ['welcome', 'practice', 'profile', 'ready'].indexOf(stage) &&
                styles.activeDot,
            ]}
          />
        ))}
      </View>
      <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
      <Text
        ref={heading}
        accessible
        accessibilityRole="header"
        style={styles.title}
      >
        {copy.title}
      </Text>
      <Text style={styles.description}>{copy.description}</Text>
      {stage === 'profile' ? (
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={copy.title}
          style={styles.options}
        >
          {profileIcons.map((value) => (
            <Button
              key={value}
              label={`${ptBR.icons[value]}${icon === value ? ' · escolhido' : ''}`}
              icon={symbols[value]}
              secondary
              role="radio"
              checked={icon === value}
              selected={icon === value}
              disabled={busy}
              onPress={() => setIcon(value)}
            />
          ))}
        </View>
      ) : (
        <View style={styles.illustration} accessible={false}>
          <Text style={styles.symbol}>
            {stage === 'ready'
              ? symbols[profile.icon]
              : stage === 'practice'
                ? '◖))'
                : '↗'}
          </Text>
        </View>
      )}
      <AudioButton instructionId={instructionId} autoplay={profile.autoplay} />
      {error ? <FeedbackPanel message={error} /> : null}
      <View style={styles.footer}>
        {stage === 'ready' ? (
          <>
            <Text style={styles.note}>{ptBR.ready.pending}</Text>
            <Button
              label={ptBR.ready.settings}
              icon="⚙"
              onPress={() => {
                manager.stop();
                router.push('/settings');
              }}
              secondary
            />
          </>
        ) : (
          <Button
            label={busy ? ptBR.common.saving : ptBR[stage].action}
            icon={stage === 'profile' ? '✓' : '→'}
            disabled={busy}
            onPress={() => {
              manager.stop();
              clearError();
              void advance(icon);
            }}
          />
        )}
        {missingAudio ? (
          <Text style={styles.development}>{ptBR.common.development}</Text>
        ) : null}
      </View>
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
  },
  brandName: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -1,
    color: tokens.colors.primary,
  },
  brandDetail: { fontSize: 11, letterSpacing: 1.5, color: tokens.colors.muted },
  progress: { flexDirection: 'row', gap: 8, marginTop: 16 },
  dot: {
    height: 5,
    flex: 1,
    backgroundColor: tokens.colors.border,
    borderRadius: 8,
  },
  activeDot: { backgroundColor: tokens.colors.primary, height: 8 },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: tokens.colors.primary,
    marginTop: 12,
  },
  title: {
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -1.3,
    fontWeight: '700',
    color: tokens.colors.text,
  },
  description: { fontSize: 21, lineHeight: 32, color: tokens.colors.muted },
  illustration: {
    minHeight: 140,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: tokens.colors.subtle,
    borderRadius: tokens.radius.card,
  },
  symbol: { fontSize: 76, color: tokens.colors.primary, padding: 16 },
  options: { gap: 12 },
  footer: { gap: 16, marginTop: 'auto', paddingTop: 8 },
  note: { fontSize: 20, lineHeight: 30, color: tokens.colors.muted },
  development: {
    color: tokens.colors.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
});
