import { StyleSheet, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

export default function DocumentsScreen() {
  return (
    <AppScreen>
      <AppText variant="title">Documents</AppText>
      <View style={styles.emptyState}>
        <View style={styles.icon}>
          <AppIcon name="documents" tintColor={colors.primary} size={24} />
        </View>
        <AppText variant="subtitle">Your library is empty</AppText>
        <AppText color={colors.textSecondary} style={styles.description}>
          Scanned and imported documents will appear here.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    paddingTop: spacing.xxxl,
    gap: spacing.md,
  },
  icon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.iconBackground,
    marginBottom: spacing.sm,
  },
  description: {
    textAlign: 'center',
  },
});
