import { Pressable } from 'react-native';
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
      className="min-h-10 flex-row items-center justify-center gap-2 rounded-2xl border px-3"
      style={({ pressed }) => ({
        borderColor: colors.border,
        backgroundColor: pressed ? colors.iconBackground : colors.surface,
      })}
    >
      <AppIcon name={icon} tintColor={colors.primary} size={16} />
      <AppText variant="caption" color={colors.text}>{label}</AppText>
    </Pressable>
  );
}
