import { StyleSheet, Text, View } from 'react-native';
import { tokens } from './tokens';

export function FeedbackPanel({ message }: { message: string }) {
  return (
    <View style={styles.panel} accessibilityLiveRegion="polite">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  panel: {
    backgroundColor: tokens.colors.notice,
    padding: 20,
    borderRadius: tokens.radius.small,
    borderWidth: 1,
    borderColor: tokens.colors.noticeText,
  },
  text: { fontSize: 18, lineHeight: 28, color: tokens.colors.noticeText },
});
