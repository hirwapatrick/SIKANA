import { StyleSheet, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

export default function ScanScreen() {
  return (
    <AppScreen>
      <View style={styles.icon}>
        <AppIcon name="scan" tintColor={colors.primary} size={28} />
      </View>
      <AppText variant="title">Scan documents</AppText>
      <AppText color={colors.textSecondary}>
        Camera capture and image or PDF import will be enabled in the scanning
        stage.
      </AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: colors.iconBackground,
    marginBottom: spacing.sm,
  },
});
