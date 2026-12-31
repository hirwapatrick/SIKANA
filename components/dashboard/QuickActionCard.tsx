import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, type AppIconName } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { useAppPreferences } from '../../src/context/AppPreferences';
import { spacing } from '../../constants/spacing';

type QuickActionCardProps = { icon: AppIconName; title: string; description: string; onPress: () => void };
export function QuickActionCard({ icon, title, description, onPress }: QuickActionCardProps) {
  const { colors } = useAppPreferences();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}. ${description}`} onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.82 : 1 }]}>
      <View style={[styles.icon, { backgroundColor: colors.iconBackground }]}>
        <AppIcon name={icon} tintColor={colors.primary} size={22} />
      </View>
      <AppText variant="label">{title}</AppText>
      <AppText variant="caption" color={colors.textSecondary}>{description}</AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 142, gap: spacing.sm, padding: spacing.lg, borderRadius: 19, borderWidth: 1 },
  icon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, marginBottom: spacing.xs },
});
