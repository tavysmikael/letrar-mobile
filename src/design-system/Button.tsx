import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type AccessibilityRole,
} from 'react-native';
import { tokens } from './tokens';

interface Props {
  label: string;
  onPress: () => void;
  icon?: string;
  hint?: string;
  disabled?: boolean;
  secondary?: boolean;
  selected?: boolean;
  role?: AccessibilityRole;
  checked?: boolean;
}

export function Button({
  label,
  onPress,
  icon,
  hint,
  disabled,
  secondary,
  selected,
  role = 'button',
  checked,
}: Props) {
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled: Boolean(disabled), selected, checked }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        selected && styles.selected,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <View style={styles.content}>
        {icon ? (
          <Text
            accessible={false}
            style={[styles.icon, secondary && styles.secondaryText]}
          >
            {icon}
          </Text>
        ) : null}
        <Text style={[styles.label, secondary && styles.secondaryText]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    minHeight: tokens.touchTarget,
    backgroundColor: tokens.colors.primary,
    borderRadius: tokens.radius.small,
    padding: 18,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: tokens.colors.primary,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  secondary: {
    backgroundColor: tokens.colors.surface,
    borderColor: tokens.colors.border,
  },
  selected: {
    borderColor: tokens.colors.primary,
    borderWidth: 3,
    backgroundColor: tokens.colors.subtle,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.55 },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: tokens.colors.surface,
    textAlign: 'center',
    flexShrink: 1,
  },
  secondaryText: { color: tokens.colors.text },
  icon: { fontSize: 26, color: tokens.colors.surface },
});
