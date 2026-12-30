import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { CategoryChip } from '../../../components/dashboard/CategoryChip';
import { QuickActionCard } from '../../../components/dashboard/QuickActionCard';
import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import {
  documentCategories,
  type DocumentCategoryId,
} from '../../../constants/documentCategories';
import { spacing } from '../../../constants/spacing';

export default function HomeTabScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const openDocuments = (query?: string) => {
    const trimmedQuery = query?.trim();
    router.push(
      trimmedQuery
        ? { pathname: '/(tabs)/documents', params: { q: trimmedQuery } }
        : '/(tabs)/documents',
    );
  };

  const openCategory = (category: DocumentCategoryId) => {
    router.push({
      pathname: '/(tabs)/documents',
      params: { category },
    });
  };

  const openScanner = () => router.push('/(tabs)/scan');

  return (
    <AppScreen>
      <View style={styles.brandRow}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <AppIcon name="scan" tintColor={colors.primary} size={20} />
          </View>
          <AppText variant="label" style={styles.brandName}>
            SIKANA
          </AppText>
        </View>
        <AppText variant="caption" color={colors.textSecondary}>
          Your workspace
        </AppText>
      </View>

      <View style={styles.greeting}>
        <AppText variant="title">Welcome back</AppText>
        <AppText color={colors.textSecondary}>
          Keep your paper documents organized and easy to find.
        </AppText>
      </View>

      <View style={styles.searchBox}>
        <AppIcon name="search" tintColor={colors.textSecondary} size={20} />
        <TextInput
          accessibilityLabel="Search documents"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setSearch}
          onSubmitEditing={() => openDocuments(search)}
          placeholder="Search documents"
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={styles.searchInput}
          value={search}
        />
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryCopy}>
          <AppText variant="label" color={colors.textSecondary}>
            DOCUMENTS SCANNED
          </AppText>
          <AppText variant="display" style={styles.count}>
            0
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            Your saved documents will be counted here.
          </AppText>
        </View>
        <View style={styles.summaryIcon}>
          <AppIcon name="documents" tintColor={colors.primary} size={24} />
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">Quick actions</AppText>
        <View style={styles.actionRow}>
          <QuickActionCard
            icon="scan"
            title="Scan document"
            description="Camera scanning is coming next"
            onPress={openScanner}
          />
          <QuickActionCard
            icon="mathematics"
            title="Scan mathematics"
            description="Math recognition is coming soon"
            onPress={openScanner}
          />
        </View>
        <View style={styles.actionRow}>
          <QuickActionCard
            icon="pdf"
            title="Upload PDF"
            description="PDF import is coming soon"
            onPress={openScanner}
          />
          <QuickActionCard
            icon="image"
            title="Import image"
            description="Image import is coming soon"
            onPress={openScanner}
          />
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">Categories</AppText>
        <View style={styles.categoryGrid}>
          {documentCategories.map((category) => (
            <CategoryChip
              key={category.id}
              label={category.label}
              onPress={() => openCategory(category.id)}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <AppText variant="subtitle">Recent documents</AppText>
          <Pressable
            accessibilityRole="button"
            onPress={() => openDocuments()}
            style={styles.viewAll}
          >
            <AppText variant="label" color={colors.primary}>
              View all
            </AppText>
          </Pressable>
        </View>
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <AppIcon name="documents" tintColor={colors.primary} size={22} />
          </View>
          <View style={styles.emptyCopy}>
            <AppText variant="label">No recent documents</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Scans and imports will appear here when document storage is
              connected.
            </AppText>
          </View>
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  greeting: {
    gap: spacing.xs,
  },
  searchBox: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  searchInput: {
    flex: 1,
    minHeight: 50,
    paddingVertical: 0,
    color: colors.text,
    fontSize: 15,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  count: {
    fontSize: 38,
    lineHeight: 44,
  },
  summaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.iconBackground,
  },
  section: {
    gap: spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewAll: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  emptyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.iconBackground,
  },
  emptyCopy: {
    flex: 1,
    gap: spacing.xs,
  },
});
