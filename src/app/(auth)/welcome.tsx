import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '../../../components/common/AppIcon';
import { AppText } from '../../../components/common/AppText';

const C = {
  bg: '#0A100D',
  card: '#111B15',
  raised: '#17251C',
  border: '#26372C',
  green: '#35D07F',
  pale: '#B5F5CE',
  white: '#F5F8F6',
  muted: '#9AA99F',
};

const features = [
  { icon: 'handwriting' as const, title: 'Handwriting', note: 'Notes and letters' },
  { icon: 'mathematics' as const, title: 'Mathematics', note: 'Equations and formulas' },
  { icon: 'documents' as const, title: 'Printed pages', note: 'Books and documents' },
  { icon: 'mixed' as const, title: 'Organized files', note: 'Everything in one place' },
];

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <AppIcon name="scan" tintColor={C.green} size={25} />
            </View>
            <View style={styles.brandCopy}>
              <AppText style={styles.brand}>SIKANA</AppText>
              <AppText style={styles.brandCaption}>INTELLIGENT DOCUMENTS</AppText>
            </View>
            <View style={styles.badge}><View style={styles.dot} /><AppText style={styles.badgeText}>AI WORKSPACE</AppText></View>
          </View>

          <View style={styles.hero}>
            <View style={styles.eyebrow}><View style={styles.eyebrowLine} /><AppText style={styles.eyebrowText}>YOUR PAPER, REIMAGINED</AppText></View>
            <AppText style={styles.heroTitle}>Every page has</AppText>
            <AppText style={styles.heroAccent}>a digital future.</AppText>
            <AppText style={styles.description}>
              Turn handwritten notes, mathematical work and printed documents into digital content you can search, edit and organize.
            </AppText>
            <View style={styles.visual}>
              <View style={styles.paper}>
                <View style={styles.paperHead}><AppIcon name="documents" tintColor="#258653" size={16} /><AppText style={styles.paperLabel}>YOUR DOCUMENT</AppText></View>
                <View style={styles.line} /><View style={styles.lineShort} />
                <AppText style={styles.formula}>f(x) = x² + 2x</AppText>
                <View style={styles.lineMedium} /><View style={styles.line} />
              </View>
              <AppIcon name="arrowRight" tintColor={C.green} size={22} />
              <View style={styles.digital}>
                <AppIcon name="scan" tintColor={C.green} size={29} />
                <AppText style={styles.digitalTitle}>DIGITAL</AppText>
                <AppText style={styles.digitalNote}>Ready to edit</AppText>
                <View style={styles.check}><AppIcon name="documents" tintColor={C.pale} size={15} /></View>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <AppText style={styles.sectionTitle}>One workspace. More possibilities.</AppText>
            <AppText style={styles.sectionNote}>BUILT FOR THE WAY YOU WORK</AppText>
            <View style={styles.grid}>
              {features.map((item) => (
                <View key={item.title} style={styles.feature}>
                  <View style={styles.featureIcon}><AppIcon name={item.icon} tintColor={C.green} size={21} /></View>
                  <AppText style={styles.featureTitle}>{item.title}</AppText>
                  <AppText style={styles.featureNote}>{item.note}</AppText>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.actions}>
            <Link href="/(auth)/register" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
                <AppText style={styles.primaryText}>Create your account</AppText>
                <AppIcon name="arrowRight" tintColor={C.bg} size={19} />
              </Pressable>
            </Link>
            <Link href="/(auth)/login" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}>
                <AppText style={styles.secondaryText}>Already have an account? <AppText style={styles.signIn}>Sign in</AppText></AppText>
              </Pressable>
            </Link>
            <AppText style={styles.footer}>PRIVATE BY DESIGN  •  YOUR DOCUMENTS, YOUR CONTROL</AppText>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { flexGrow: 1 },
  content: { paddingHorizontal: 22, paddingTop: 15, paddingBottom: 26, gap: 25 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  brandMark: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: '#142A1D', borderWidth: 1, borderColor: '#245238' },
  brandCopy: { flex: 1, gap: 2 },
  brand: { color: C.white, fontSize: 19, fontWeight: '900', letterSpacing: 2.2 },
  brandCaption: { color: C.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1.1 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 7, borderRadius: 20, backgroundColor: '#14251A', borderWidth: 1, borderColor: '#254431' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  badgeText: { color: C.pale, fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  hero: { padding: 21, borderRadius: 25, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, gap: 9, overflow: 'hidden' },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 7 },
  eyebrowLine: { width: 19, height: 2, backgroundColor: C.green, borderRadius: 2 },
  eyebrowText: { color: C.pale, fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  heroTitle: { color: C.white, fontSize: 29, lineHeight: 35, fontWeight: '800', letterSpacing: -0.8 },
  heroAccent: { color: C.green, fontSize: 30, lineHeight: 37, fontWeight: '900', letterSpacing: -0.9 },
  description: { color: C.muted, fontSize: 13, lineHeight: 21, marginTop: 5 },
  visual: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 13, padding: 13, borderRadius: 17, backgroundColor: '#0C1510', borderWidth: 1, borderColor: '#203328', gap: 10 },
  paper: { width: 139, minHeight: 119, padding: 12, borderRadius: 10, backgroundColor: '#E8EEE9', gap: 9 },
  paperHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  paperLabel: { color: '#415348', fontSize: 7, fontWeight: '800', letterSpacing: 0.4 },
  line: { width: '92%', height: 4, borderRadius: 3, backgroundColor: '#B9C7BD' },
  lineShort: { width: '58%', height: 4, borderRadius: 3, backgroundColor: '#C5D0C8' },
  lineMedium: { width: '72%', height: 4, borderRadius: 3, backgroundColor: '#C5D0C8' },
  formula: { color: '#1A3424', fontSize: 10, fontWeight: '800' },
  digital: { width: 91, minHeight: 119, borderRadius: 11, backgroundColor: '#14251A', borderWidth: 1, borderColor: '#28563A', alignItems: 'center', justifyContent: 'center', padding: 8, gap: 7 },
  digitalTitle: { color: C.pale, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  digitalNote: { color: C.muted, fontSize: 8 },
  check: { width: 25, height: 25, borderRadius: 8, backgroundColor: '#1E3B29', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  section: { gap: 5 },
  sectionTitle: { color: C.white, fontSize: 16, fontWeight: '800' },
  sectionNote: { color: C.muted, fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  feature: { width: '48%', flexGrow: 1, minHeight: 105, padding: 13, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, gap: 5 },
  featureIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: '#193324', alignItems: 'center', justifyContent: 'center', marginBottom: 3 },
  featureTitle: { color: C.white, fontSize: 12, fontWeight: '800' },
  featureNote: { color: C.muted, fontSize: 10 },
  actions: { gap: 11 },
  primary: { minHeight: 56, borderRadius: 16, backgroundColor: C.green, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 18 },
  primaryText: { color: '#07130B', fontSize: 14, fontWeight: '900' },
  secondary: { minHeight: 53, borderRadius: 16, borderWidth: 1, borderColor: '#304438', backgroundColor: '#101A14', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 15 },
  secondaryText: { color: C.muted, fontSize: 12, fontWeight: '600' },
  signIn: { color: C.green, fontWeight: '900' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  footer: { color: '#718177', fontSize: 8, fontWeight: '700', letterSpacing: 0.8, textAlign: 'center', marginTop: 4 },
});
