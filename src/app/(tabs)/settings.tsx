import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';

function SettingsRow({
  icon,
  title,
  description,
  value,
  onValueChange,
}: {
  icon: 'scan' | 'documents' | 'profile' | 'business';
  title: string;
  description: string;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <AppIcon name={icon} tintColor={colors.primary} size={19} />
      </View>
      <View style={styles.rowCopy}>
        <AppText variant="label">{title}</AppText>
        <AppText variant="caption" color={colors.textSecondary}>
          {description}
        </AppText>
      </View>
      {onValueChange ? (
        <Switch
          accessibilityLabel={title}
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={colors.surface}
        />
      ) : null}
    </View>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <AppText variant="label" color={colors.textSecondary}>
        {title.toUpperCase()}
      </AppText>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  const [autoEnhance, setAutoEnhance] = useState(true);
  const [saveOriginals, setSaveOriginals] = useState(true);

  return (
    <AppScreen>
      <View style={styles.heading}>
        <AppText variant="title">Settings</AppText>
        <AppText color={colors.textSecondary}>
          Customize your SIKANA workspace and scanning preferences.
        </AppText>
      </View>

      <Section title="Scanning">
        <SettingsRow
          icon="scan"
          title="Auto-enhance scans"
          description="Prepare captured pages for clearer reading."
          value={autoEnhance}
          onValueChange={setAutoEnhance}
        />
        <View style={styles.separator} />
        <SettingsRow
          icon="documents"
          title="Keep original images"
          description="Retain the original capture alongside processed scans."
          value={saveOriginals}
          onValueChange={setSaveOriginals}
        />
      </Section>

      <Section title="App preferences">
        <SettingsRow
          icon="profile"
          title="Language"
          description="English · More languages planned"
        />
        <View style={styles.separator} />
        <SettingsRow
          icon="business"
          title="Appearance"
          description="System default"
        />
      </Section>

      <Section title="About">
        <View style={styles.about}>
          <View style={styles.logo}>
            <AppIcon name="scan" tintColor={colors.accent} size={25} />
          </View>
          <View style={styles.aboutCopy}>
            <AppText variant="subtitle">SIKANA</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              AI-powered document recognition
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Version 1.0.0 · Built to turn paper into possibility.
            </AppText>
          </View>
        </View>
      </Section>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: spacing.xs,
  },
  section: {
    gap: spacing.sm,
  },
  card: {
    paddingHorizontal: spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  row: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.iconBackground,
  },
  rowCopy: {
    flex: 1,
    gap: 3,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  about: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dark,
  },
  aboutCopy: {
    flex: 1,
    gap: spacing.xs,
  },
});
