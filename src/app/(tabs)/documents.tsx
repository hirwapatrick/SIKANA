import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { useAppPreferences } from '../../context/AppPreferences';
import { documentCategories } from '../../../constants/documentCategories';
import { spacing } from '../../../constants/spacing';

export default function DocumentsScreen() {
  const router = useRouter();
  const { colors } = useAppPreferences();
  const params = useLocalSearchParams<{
    category?: string | string[];
    q?: string | string[];
  }>();
  const query = getFirstParam(params.q).trim();
  const categoryId = getFirstParam(params.category);
  const category = documentCategories.find((item) => item.id === categoryId);
  const emptyTitle = query
    ? 'No matching documents'
    : category
      ? `No ${category.label.toLowerCase()} documents yet`
      : 'Your library is empty';
  const emptyDescription = query
    ? `No saved documents match "${query}".`
    : 'Scanned and imported documents will appear here.';

  return (
    <AppScreen>
      <AppText variant="title">Documents</AppText>
      <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.icon, { backgroundColor: colors.iconBackground }]}>
          <AppIcon name="documents" tintColor={colors.primary} size={24} />
        </View>
        <AppText variant="subtitle">{emptyTitle}</AppText>
        <AppText color={colors.textSecondary} style={styles.description}>
          {emptyDescription}
        </AppText>
        {query || category ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/(tabs)/documents')}
            style={styles.clearFilters}
          >
            <AppText variant="label" color={colors.primary}>
              Clear filters
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </AppScreen>
  );
}

function getFirstParam(value?: string | string[]) {
  return Array.isArray(value) ? (value[0] ?? '') : (value ?? '');
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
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
  clearFilters: {
    padding: spacing.sm,
  },
});
