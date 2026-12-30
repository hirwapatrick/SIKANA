import { StyleSheet, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

export default function HomeTabScreen() {
  return (
    <AppScreen>
      <View style={styles.brand}>
        <View style={styles.brandMark}>
          <AppIcon name="scan" tintColor={colors.primary} size={20} />
        </View>
        <AppText variant="label" style={styles.brandName}>
          SIKANA
        </AppText>
      </View>

      <View style={styles.intro}>
        <AppText variant="label" color={colors.primary}>
          YOUR DOCUMENT WORKSPACE
        </AppText>
        <AppText variant="display" style={styles.headline}>
          Paper to digital,{'\n'}made simple.
        </AppText>
        <AppText color={colors.textSecondary}>
          Capture, recognize, and organize documents from one clear workspace.
        </AppText>
      </View>

      <View style={styles.note}>
        <AppText variant="subtitle">Welcome to SIKANA</AppText>
        <AppText color={colors.textSecondary}>
          Your workspace is ready. Camera scanning, document recognition, and
          your library will be added in the upcoming development stages.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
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
  intro: {
    gap: spacing.md,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
  },
  headline: {
    letterSpacing: -0.8,
  },
  note: {
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
});
