import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { CategoryChip } from '../../../components/dashboard/CategoryChip';
import { QuickActionCard } from '../../../components/dashboard/QuickActionCard';
import { useAppPreferences } from '../../context/AppPreferences';
import {
  documentCategories,
  type DocumentCategoryId,
} from '../../../constants/documentCategories';
import { spacing } from '../../../constants/spacing';

export default function HomeTabScreen() {
  const router = useRouter();
  const { colors, t } = useAppPreferences();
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
    router.push({ pathname: '/(tabs)/documents', params: { category } });
  };

  const openScanner = () => router.push('/(tabs)/scan');

  return (
    <AppScreen>
      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={[styles.brandIcon, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="scan" tintColor={colors.primary} size={23} />
          </View>
          <View style={styles.brandText}>
            <AppText style={styles.brandName}>SIKANA</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Intelligent workspace
            </AppText>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('settings')}
          onPress={() => router.push('/(tabs)/settings')}
          style={[
            styles.settingsButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <AppIcon name="settings" tintColor={colors.textSecondary} size={21} />
        </Pressable>
      </View>

      <View style={styles.greeting}>
        <AppText variant="caption" color={colors.primary} style={styles.eyebrow}>
          YOUR DOCUMENT WORKSPACE
        </AppText>
        <AppText variant="display" style={styles.greetingTitle}>
          Welcome back!
        </AppText>
        <AppText color={colors.textSecondary} style={styles.intro}>
          Capture, organize and digitize your documents effortlessly.
        </AppText>
      </View>

      <View
        style={[
          styles.searchBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <AppIcon name="search" tintColor={colors.textSecondary} size={20} />
        <TextInput
          accessibilityLabel="Search your documents"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setSearch}
          onSubmitEditing={() => openDocuments(search)}
          placeholder="Search your documents..."
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={[styles.searchInput, { color: colors.text }]}
          value={search}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search documents"
          hitSlop={8}
          onPress={() => openDocuments(search)}
        >
          <AppIcon name="arrowRight" tintColor={colors.primary} size={19} />
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Start scanning a document"
        onPress={openScanner}
        style={({ pressed }) => [styles.heroCard, pressed && styles.heroPressed]}
      >
        <View style={styles.heroTop}>
          <View style={styles.heroBadge}>
            <View style={styles.onlineDot} />
            <AppText style={styles.heroBadgeText}>SMART DOCUMENT SCANNER</AppText>
          </View>
          <View style={styles.heroIcon}>
            <AppIcon name="scan" tintColor="#4ADE80" size={27} />
          </View>
        </View>

        <View style={styles.heroContent}>
          <AppText style={styles.heroTitle}>Paper to digital.</AppText>
          <AppText style={styles.heroTitleAccent}>Made simple.</AppText>
          <AppText style={styles.heroDescription}>
            Scan documents, handwritten notes and mathematical expressions.
          </AppText>
        </View>

        <View style={styles.heroBottom}>
          <View style={styles.scanButton}>
            <AppText style={styles.scanButtonText}>Start scanning</AppText>
            <AppIcon name="arrowRight" tintColor="#052E16" size={18} />
          </View>
          <AppIcon name="documents" tintColor="#64748B" size={29} />
        </View>
        <View pointerEvents="none" style={styles.heroDecoration} />
      </Pressable>

      <View style={styles.statsRow}>
        <View
          style={[
            styles.statCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.statIcon, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="documents" tintColor={colors.primary} size={19} />
          </View>
          <AppText variant="title">0</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Documents</AppText>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.statIcon, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="scan" tintColor={colors.primary} size={19} />
          </View>
          <AppText variant="title">0</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Pages scanned</AppText>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <AppText variant="subtitle">Quick actions</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Get started</AppText>
        </View>
        <View style={styles.actionRow}>
          <QuickActionCard
            icon="scan"
            title="Scan document"
            description="Capture paper documents"
            onPress={openScanner}
          />
          <QuickActionCard
            icon="mathematics"
            title="Mathematics"
            description="Recognize equations"
            onPress={openScanner}
          />
        </View>
        <View style={styles.actionRow}>
          <QuickActionCard
            icon="pdf"
            title="Upload PDF"
            description="Import PDF documents"
            onPress={openScanner}
          />
          <QuickActionCard
            icon="image"
            title="Import image"
            description="Choose from gallery"
            onPress={openScanner}
          />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <AppText variant="subtitle">Explore categories</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Browse</AppText>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {documentCategories.map((category) => (
            <CategoryChip
              key={category.id}
              icon={category.icon}
              label={category.label}
              onPress={() => openCategory(category.id)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <AppText variant="subtitle">Recent documents</AppText>
          <Pressable
            accessibilityRole="button"
            onPress={() => openDocuments()}
            style={styles.viewAllButton}
          >
            <AppText variant="label" color={colors.primary}>View all</AppText>
            <AppIcon name="arrowRight" tintColor={colors.primary} size={15} />
          </Pressable>
        </View>

        <View
          style={[
            styles.emptyCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.emptyIcon, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="documents" tintColor={colors.primary} size={25} />
          </View>
          <AppText variant="subtitle" style={styles.emptyTitle}>
            Your workspace is empty
          </AppText>
          <AppText
            variant="caption"
            color={colors.textSecondary}
            style={styles.emptyDescription}
          >
            Your scanned and imported documents will appear here. Start by
            scanning your first document.
          </AppText>
          <Pressable
            accessibilityRole="button"
            onPress={openScanner}
            style={styles.emptyButton}
          >
            <AppText style={styles.emptyButtonText}>Scan your first document</AppText>
            <AppIcon name="arrowRight" tintColor="#052E16" size={17} />
          </Pressable>
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  brandIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: { gap: 2 },
  brandName: { fontSize: 19, fontWeight: '800', letterSpacing: 1.5 },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: { gap: spacing.xs },
  eyebrow: { letterSpacing: 1.1, fontWeight: '700' },
  greetingTitle: { fontSize: 30, lineHeight: 37 },
  intro: { lineHeight: 23, maxWidth: 330 },
  searchBox: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
  },
  searchInput: { flex: 1, minHeight: 52, paddingVertical: 0, fontSize: 14 },
  heroCard: {
    overflow: 'hidden',
    position: 'relative',
    minHeight: 296,
    padding: spacing.xl,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#244331',
    backgroundColor: '#101D16',
    gap: spacing.xl,
  },
  heroPressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: '#1C3828',
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4ADE80' },
  heroBadgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8, color: '#C8F7D8' },
  heroIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1B3524',
  },
  heroContent: { gap: 3 },
  heroTitle: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: '#FFFFFF' },
  heroTitleAccent: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: '#4ADE80' },
  heroDescription: { color: '#D1D5DB', fontSize: 13, lineHeight: 21, marginTop: spacing.sm, maxWidth: 275 },
  heroBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scanButton: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 15,
    backgroundColor: '#4ADE80',
  },
  scanButtonText: { color: '#052E16', fontSize: 13, fontWeight: '800' },
  heroDecoration: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: 'rgba(74,222,128,0.12)',
    right: -85,
    bottom: -85,
  },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  statCard: {
    flex: 1,
    minHeight: 122,
    padding: spacing.lg,
    borderRadius: 21,
    borderWidth: 1,
    gap: spacing.xs,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  section: { gap: spacing.md },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  actionRow: { flexDirection: 'row', gap: spacing.md },
  categoryList: { gap: spacing.sm, paddingRight: spacing.xl },
  viewAllButton: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.xs },
  emptyCard: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: 20,
    borderWidth: 1,
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: { textAlign: 'center' },
  emptyDescription: { textAlign: 'center', lineHeight: 20, marginTop: spacing.xs, maxWidth: 280 },
  emptyButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 14,
    backgroundColor: '#4ADE80',
    marginTop: spacing.lg,
  },
  emptyButtonText: { color: '#052E16', fontSize: 12, fontWeight: '800' },
});
