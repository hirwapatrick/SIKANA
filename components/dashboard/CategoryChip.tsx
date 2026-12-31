import { Pressable, StyleSheet } from 'react-native';
import { AppIcon, type AppIconName } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { useAppPreferences } from '../../src/context/AppPreferences';
import { spacing } from '../../constants/spacing';

type CategoryChipProps = { icon: AppIconName; label: string; onPress: () => void };
export function CategoryChip({ icon, label, onPress }: CategoryChipProps) {
  const { colors } = useAppPreferences();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`View ${label.toLowerCase()} documents`} onPress={onPress}
      style={({ pressed }) => [styles.chip, { borderColor: colors.border, backgroundColor: pressed ? colors.iconBackground : colors.surface }]}>
      <AppIcon name={icon} tintColor={colors.primary} size={16} />
      <AppText variant="caption" color={colors.text}>{label}</AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: { minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, paddingHorizontal: spacing.md, borderRadius: 14, borderWidth: 1 },
});
