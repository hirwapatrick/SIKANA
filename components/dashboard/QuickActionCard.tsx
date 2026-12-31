import { Pressable, StyleSheet, View } from 'react-native';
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
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.78 : 1,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.iconBackground }]}>
        <AppIcon name={icon} tintColor={colors.primary} size={22} />
      </View>
      <AppText variant="label">{title}</AppText>
      <AppText variant="caption" color={colors.textSecondary}>{description}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 144,
    flex: 1,
    gap: 8,
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginBottom: 4,
  },
});
