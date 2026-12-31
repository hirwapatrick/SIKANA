import { Pressable, View } from 'react-native';
import { AppIcon, type AppIconName } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { useAppPreferences } from '../../src/context/AppPreferences';

type QuickActionCardProps = {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
};

export function QuickActionCard({ icon, title, description, onPress }: QuickActionCardProps) {
  const { colors } = useAppPreferences();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      className="min-h-36 flex-1 gap-2 rounded-3xl border p-4"
      style={({ pressed }) => ({
        backgroundColor: colors.surface,
        borderColor: colors.border,
        opacity: pressed ? 0.78 : 1,
        transform: [{ scale: pressed ? 0.985 : 1 }],
      })}
    >
      <View className="mb-1 h-11 w-11 items-center justify-center rounded-2xl" style={{ backgroundColor: colors.iconBackground }}>
        <AppIcon name={icon} tintColor={colors.primary} size={22} />
      </View>
      <AppText variant="label">{title}</AppText>
      <AppText variant="caption" color={colors.textSecondary}>{description}</AppText>
    </Pressable>
  );
}
