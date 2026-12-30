import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type AuthRouteButtonProps = {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
};

export function AuthRouteButton({
  href,
  label,
  variant = 'primary',
}: AuthRouteButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          isPrimary ? styles.primary : styles.secondary,
          pressed ? styles.pressed : null,
        ]}
      >
        <AppText
          variant="label"
          color={isPrimary ? colors.surface : colors.primary}
        >
          {label}
        </AppText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.84,
  },
});
