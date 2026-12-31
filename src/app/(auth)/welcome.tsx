import { StyleSheet, View } from 'react-native';

import { AuthHeader } from '../../../components/auth/AuthHeader';
import { AuthRouteButton } from '../../../components/auth/AuthRouteButton';
import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

const features = [
  {
    icon: 'handwriting' as const,
    title: 'Handwriting',
    description: 'Notes and letters',
  },
  {
    icon: 'mathematics' as const,
    title: 'Mathematics',
    description: 'Equations and formulas',
  },
  {
    icon: 'documents' as const,
    title: 'Printed documents',
    description: 'Books and pages',
  },
  {
    icon: 'mixed' as const,
    title: 'Organization',
    description: 'Manage your files',
  },
];

export default function WelcomeScreen() {
  return (
    <AppScreen>
      <AuthHeader
        title="Paper to digital."
        description="Capture, recognize, and organize your documents with SIKANA."
      />

      <View style={styles.hero}>
        <View style={styles.heroBadge}>
          <View style={styles.dot} />
          <AppText style={styles.badgeText}>
            YOUR DOCUMENTS, REIMAGINED
          </AppText>
        </View>

        <AppText style={styles.heroTitle}>Everything starts</AppText>
        <AppText style={styles.heroAccent}>with a scan.</AppText>

        <AppText style={styles.heroDescription}>
          Transform handwritten notes, mathematical work and printed pages
          into digital documents.
        </AppText>

        <View style={styles.visual}>
          <View style={styles.visualDocument}>
            <AppIcon name="documents" tintColor="#FFFFFF" size={34} />
            <AppText style={styles.visualLabel}>PAPER</AppText>
          </View>

          <AppIcon name="arrowRight" tintColor={colors.accent} size={25} />

          <View style={styles.visualDocument}>
            <AppIcon name="scan" tintColor={colors.accent} size={34} />
            <AppText style={styles.visualLabel}>DIGITAL</AppText>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">
          Everything you need in one place
        </AppText>

        <View style={styles.featureGrid}>
          {features.map((feature) => (
            <View key={feature.title} style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <AppIcon
                  name={feature.icon}
                  tintColor={colors.primary}
                  size={22}
                />
              </View>
              <AppText variant="label">{feature.title}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {feature.description}
              </AppText>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <AuthRouteButton
          href="/(auth)/register"
          label="Create your account"
        />

        <AuthRouteButton
          href="/(auth)/login"
          label="Already have an account? Sign in"
          variant="secondary"
        />

        <AppText style={styles.footer}>
          Your documents. Your workspace. SIKANA.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.dark,
    borderRadius: 24,
    padding: spacing.xl,
    gap: spacing.md,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#24352A',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginBottom: spacing.sm,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  badgeText: {
    color: '#BBF7D0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '800',
  },
  heroAccent: {
    color: colors.accent,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
  },
  heroDescription: {
    color: '#D1D5DB',
    fontSize: 13,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  visual: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: 16,
    backgroundColor: '#1C2930',
  },
  visualDocument: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  visualLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  section: {
    gap: spacing.md,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  featureCard: {
    width: '47%',
    flexGrow: 1,
    minHeight: 125,
    padding: spacing.md,
    gap: spacing.xs,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.iconBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  actions: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  footer: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
