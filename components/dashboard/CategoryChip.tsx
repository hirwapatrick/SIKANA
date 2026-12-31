import { Pressable, StyleSheet } from 'react-native';
import { AppIcon, type AppIconName } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { useAppPreferences } from '../../src/context/AppPreferences';

type CategoryChipProps = {
  icon: AppIconName;
  label: string;
  onPress: () => void;
};

export function CategoryChip({ icon, label, onPress }: CategoryChipProps) {
  const { colors } = useAppPreferences();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${label.toLowerCase()} documents`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          borderColor: colors.border,
          backgroundColor: pressed ? colors.iconBackground : colors.surface,
        },
      ]}
    >
      <AppIcon name={icon} tintColor={colors.primary} size={16} />
      <AppText variant="caption" color={colors.text}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
  },
});
