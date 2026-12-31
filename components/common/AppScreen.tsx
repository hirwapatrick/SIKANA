import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppPreferences } from '../../src/context/AppPreferences';
import { spacing } from '../../constants/spacing';
export function AppScreen({ children }: { children: ReactNode }) {
 const { colors } = useAppPreferences();
 return <SafeAreaView edges={['top']} style={[styles.safeArea,{backgroundColor:colors.background}]}><ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}><View style={styles.content}>{children}</View></ScrollView></SafeAreaView>;
}
const styles=StyleSheet.create({safeArea:{flex:1},scrollContent:{flexGrow:1},content:{flex:1,paddingHorizontal:spacing.xl,paddingTop:spacing.xl,paddingBottom:spacing.xxxl,gap:spacing.lg}});
