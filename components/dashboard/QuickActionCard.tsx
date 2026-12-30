import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, type AppIconName } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type QuickActionCardProps = {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
};

export function QuickActionCard({
  icon,
  title,
  description,
  onPress,
}: QuickActionCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed ? styles.pressed : null]}
    >
      <View style={styles.icon}>
        <AppIcon name={icon} tintColor={colors.primary} size={22} />
      </View>
      <AppText variant="label">{title}</AppText>
      <AppText variant="caption" color={colors.textSecondary}>
        {description}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 142,
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: colors.iconBackground,
    marginBottom: spacing.xs,
  },
  pressed: {
    opacity: 0.82,
  },
});
