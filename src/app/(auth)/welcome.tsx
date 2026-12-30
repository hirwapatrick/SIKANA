import { StyleSheet, View } from 'react-native';

import { AuthHeader } from '../../../components/auth/AuthHeader';
import { AuthRouteButton } from '../../../components/auth/AuthRouteButton';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

export default function WelcomeScreen() {
  return (
    <AppScreen>
      <AuthHeader
        title="Paper to digital, made simple."
        description="Capture, recognize, and organize your documents with SIKANA."
      />
      <View style={styles.introCard}>
        <AppText variant="subtitle">Your documents, clearer</AppText>
        <AppText color={colors.textSecondary}>
          One place for your scans, notes, forms, and important files.
        </AppText>
      </View>
      <View style={styles.actions}>
        <AuthRouteButton href="/(auth)/register" label="Create account" />
        <AuthRouteButton
          href="/(auth)/login"
          label="Sign in"
          variant="secondary"
        />
      </View>
      <AppText variant="caption" color={colors.textSecondary} style={styles.note}>
        Sign-in and account creation require the SIKANA authentication service.
      </AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  introCard: {
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actions: {
    gap: spacing.md,
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
  note: {
    textAlign: 'center',
  },
});
