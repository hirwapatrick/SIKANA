import { StyleSheet, View } from 'react-native';

import { AppIcon } from '../common/AppIcon';
import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type AuthHeaderProps = {
  title: string;
  description: string;
};

export function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.brandMark}>
          <AppIcon name="scan" tintColor={colors.primary} size={20} />
        </View>
        <AppText variant="label" style={styles.brandName}>
          SIKANA
        </AppText>
      </View>
      <View style={styles.copy}>
        <AppText variant="title">{title}</AppText>
        <AppText color={colors.textSecondary}>{description}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xxxl,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.iconBackground,
  },
  brandName: {
    letterSpacing: 1.1,
  },
  copy: {
    gap: spacing.sm,
  },
});
