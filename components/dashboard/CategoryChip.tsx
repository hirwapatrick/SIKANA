import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type CategoryChipProps = {
  label: string;
  onPress: () => void;
};

export function CategoryChip({ label, onPress }: CategoryChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${label.toLowerCase()} documents`}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, pressed ? styles.pressed : null]}
    >
      <AppText variant="caption" color={colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pressed: {
    backgroundColor: colors.iconBackground,
  },
});
