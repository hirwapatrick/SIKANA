import { StyleSheet, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

export default function ProfileScreen() {
  return (
    <AppScreen>
      <AppText variant="title">Profile</AppText>
      <View style={styles.card}>
        <View style={styles.icon}>
          <AppIcon name="profile" tintColor={colors.primary} size={24} />
        </View>
        <AppText variant="subtitle">Your account</AppText>
        <AppText color={colors.textSecondary}>
          Account details and preferences will be available after
          authentication is added.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  icon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.iconBackground,
  },
});
