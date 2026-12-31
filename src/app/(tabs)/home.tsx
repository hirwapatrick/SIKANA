import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CategoryChip } from '../../../components/dashboard/CategoryChip';
import { QuickActionCard } from '../../../components/dashboard/QuickActionCard';
import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { useAppPreferences } from '../../context/AppPreferences';
import { documentCategories, type DocumentCategoryId } from '../../../constants/documentCategories';
import { spacing } from '../../../constants/spacing';

export default function HomeTabScreen() {
  const router = useRouter();
  const { colors, t } = useAppPreferences();
  const [search, setSearch] = useState('');

  const openDocuments = (query?: string) => {
    const trimmedQuery = query?.trim();
    router.push(trimmedQuery ? { pathname: '/(tabs)/documents', params: { q: trimmedQuery } } : '/(tabs)/documents');
  };
  const openCategory = (category: DocumentCategoryId) => router.push({ pathname: '/(tabs)/documents', params: { category } });
  const openScanner = () => router.push('/(tabs)/scan');

  return (
    <AppScreen>
      <View style={styles.brandRow}>
        <View style={styles.brand}>
          <View style={[styles.brandMark, { backgroundColor: colors.iconBackground }]}>
            <AppIcon name="scan" tintColor={colors.primary} size={22} />
          </View>
          <View style={styles.brandCopy}>
            <AppText variant="label" style={styles.brandName}>SIKANA</AppText>
            <AppText variant="caption" color={colors.textSecondary}>Intelligent workspace</AppText>
          </View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('settings')} onPress={() => router.push('/(tabs)/settings')} style={[styles.settingsButton, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppIcon name="settings" tintColor={colors.textSecondary} size={21} />
        </Pressable>
      </View>

      <View style={styles.greeting}>
        <AppText variant="caption" color={colors.primary} style={styles.eyebrow}>YOUR DOCUMENT WORKSPACE</AppText>
        <AppText variant="display" style={styles.welcome}>Welcome back!</AppText>
        <AppText color={colors.textSecondary} style={styles.intro}>Capture, organize and digitize your documents effortlessly.</AppText>
      </View>

      <Pressable accessibilityRole="button" onPress={() => openDocuments(search)} style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppIcon name="search" tintColor={colors.textSecondary} size={20} />
        <TextInput accessibilityLabel="Search your documents" autoCapitalize="none" autoCorrect={false} onChangeText={setSearch} onSubmitEditing={() => openDocuments(search)} placeholder="Search your documents..." placeholderTextColor={colors.textSecondary} returnKeyType="search" style={[styles.searchInput, { color: colors.text }]} value={search} />
      </Pressable>

      <Pressable accessibilityRole="button" onPress={openScanner} style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.heroBadge}><View style={styles.liveDot} /><AppText variant="caption" color="#C8F7D8" style={styles.badgeText}>SMART DOCUMENT SCANNER</AppText></View>
          <View style={styles.heroIcon}><AppIcon name="scan" tintColor="#4ADE80" size={27} /></View>
        </View>
        <View style={styles.heroCopy}>
          <AppText variant="title" color="#FFFFFF" style={styles.heroTitle}>Paper to digital.</AppText>
          <AppText variant="title" color="#4ADE80" style={styles.heroTitle}>Made simple.</AppText>
          <AppText color="#D1D5DB" style={styles.heroDescription}>Scan documents, handwritten notes and mathematical expressions.</AppText>
        </View>
        <View style={styles.heroBottom}>
          <View style={styles.scanButton}><AppText variant="label" color="#052E16">Start scanning</AppText><AppIcon name="arrowRight" tintColor="#052E16" size={18} /></View>
          <AppIcon name="documents" tintColor="#64748B" size={27} />
        </View>
        <View pointerEvents="none" style={styles.heroOrbit} />
      </Pressable>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.statIcon, { backgroundColor: colors.iconBackground }]}><AppIcon name="documents" tintColor={colors.primary} size={19} /></View>
          <AppText variant="title" color={colors.text}>0</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Documents</AppText>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.statIcon, { backgroundColor: colors.iconBackground }]}><AppIcon name="scan" tintColor={colors.primary} size={19} /></View>
          <AppText variant="title" color={colors.text}>0</AppText>
          <AppText variant="caption" color={colors.textSecondary}>Pages scanned</AppText>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}><AppText variant="subtitle">Quick actions</AppText><AppText variant="caption" color={colors.textSecondary}>Get started</AppText></View>
        <View style={styles.actionRow}>
          <QuickActionCard icon="scan" title="Scan document" description="Capture a document page" onPress={openScanner} />
          <QuickActionCard icon="mathematics" title="Scan mathematics" description="Recognize handwritten math" onPress={openScanner} />
        </View>
        <View style={styles.actionRow}>
          <QuickActionCard icon="pdf" title="Upload PDF" description="Import an existing PDF" onPress={openScanner} />
          <QuickActionCard icon="image" title="Import image" description="Choose an image to scan" onPress={openScanner} />
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">Categories</AppText>
        <View style={styles.categoryGrid}>{documentCategories.map(category => <CategoryChip key={category.id} icon={category.icon} label={category.label} onPress={() => openCategory(category.id)} />)}</View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <AppText variant="subtitle">Recent documents</AppText>
          <Pressable accessibilityRole="button" onPress={() => openDocuments()} style={styles.viewAll}><AppText variant="label" color={colors.primary}>View all</AppText></Pressable>
        </View>
        <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.iconBackground }]}><AppIcon name="documents" tintColor={colors.primary} size={22} /></View>
          <View style={styles.emptyCopy}><AppText variant="label">No recent documents</AppText><AppText variant="caption" color={colors.textSecondary}>Your scans and imports will appear here.</AppText></View>
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  brandMark: { width: 46, height: 46, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  brandCopy: { gap: 2 },
  brandName: { letterSpacing: 1.5, fontSize: 16 },
  settingsButton: { width: 44, height: 44, borderRadius: 15, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  greeting: { gap: spacing.xs },
  eyebrow: { letterSpacing: 1.1, fontWeight: '700' },
  welcome: { fontSize: 31, lineHeight: 37 },
  intro: { lineHeight: 24, maxWidth: 320 },
  searchBox: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, borderRadius: 17, borderWidth: 1 },
  searchInput: { flex: 1, minHeight: 52, paddingVertical: 0, fontSize: 15 },
  heroCard: { overflow: 'hidden', position: 'relative', minHeight: 300, padding: spacing.xl, borderRadius: 27, backgroundColor: '#101D16', gap: spacing.xl },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 30, backgroundColor: '#1C3828' },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4ADE80' },
  badgeText: { fontSize: 10, letterSpacing: 0.8, fontWeight: '700' },
  heroIcon: { width: 54, height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1B3524' },
  heroCopy: { gap: 3 },
  heroTitle: { fontSize: 29, lineHeight: 36 },
  heroDescription: { marginTop: spacing.md, lineHeight: 23, maxWidth: 290 },
  heroBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scanButton: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, borderRadius: 15, backgroundColor: '#4ADE80' },
  heroOrbit: { position: 'absolute', width: 170, height: 170, borderRadius: 90, borderWidth: 1, borderColor: 'rgba(74,222,128,0.10)', right: -85, bottom: -85 },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  statCard: { flex: 1, minHeight: 122, padding: spacing.lg, borderRadius: 20, borderWidth: 1, gap: spacing.xs },
  statIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xs },
  section: { gap: spacing.md },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  actionRow: { flexDirection: 'row', gap: spacing.md },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  viewAll: { paddingVertical: spacing.xs, paddingHorizontal: spacing.sm },
  emptyCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: 18, borderWidth: 1 },
  emptyIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  emptyCopy: { flex: 1, gap: spacing.xs },
});
