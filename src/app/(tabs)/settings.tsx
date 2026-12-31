import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { AppIcon } from '../../../components/common/AppIcon';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { useAppPreferences, type Language, type ThemeMode } from '../../context/AppPreferences';
import { spacing } from '../../../constants/spacing';

function Section({title,children}:{title:string;children:ReactNode}) {
 const {colors}=useAppPreferences();
 return <View style={styles.section}><AppText variant="label" color={colors.textSecondary}>{title.toUpperCase()}</AppText><View style={[styles.card,{backgroundColor:colors.surface,borderColor:colors.border}]}>{children}</View></View>;
}
function Choice({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}) {
 const {colors}=useAppPreferences();
 return <Pressable accessibilityRole="button" accessibilityState={{selected}} onPress={onPress} style={[styles.choice,{borderColor:selected?colors.primary:colors.border,backgroundColor:selected?colors.iconBackground:colors.surface}]}><AppText variant="label" color={selected?colors.primary:colors.text}>{label}</AppText>{selected?<AppIcon name="check" tintColor={colors.primary} size={16}/>:null}</Pressable>;
}
export default function SettingsScreen(){
 const {theme,language,colors,t,setTheme,setLanguage}=useAppPreferences();
 const [autoEnhance,setAutoEnhance]=useState(true);
 const [saveOriginals,setSaveOriginals]=useState(true);
 const themes:ThemeMode[]=['system','light','dark'];
 const languages:Language[]=['en','fr','rw'];
 const languageNames:Record<Language,string>={en:'English',fr:'Français',rw:'Kinyarwanda'};
 return <AppScreen>
  <View style={styles.heading}><AppText variant="title">{t('settings')}</AppText><AppText color={colors.textSecondary}>{t('description')}</AppText></View>
  <Section title={t('scanning')}>
   <View style={styles.settingRow}><View style={styles.rowCopy}><AppText variant="label">{t('auto')}</AppText><AppText variant="caption" color={colors.textSecondary}>{t('autoHint')}</AppText></View><Switch value={autoEnhance} onValueChange={setAutoEnhance} trackColor={{false:colors.border,true:colors.primary}} thumbColor={colors.surface}/></View>
   <View style={[styles.separator,{backgroundColor:colors.border}]}/>
   <View style={styles.settingRow}><View style={styles.rowCopy}><AppText variant="label">{t('originals')}</AppText><AppText variant="caption" color={colors.textSecondary}>{t('originalsHint')}</AppText></View><Switch value={saveOriginals} onValueChange={setSaveOriginals} trackColor={{false:colors.border,true:colors.primary}} thumbColor={colors.surface}/></View>
  </Section>
  <Section title={t('preferences')}>
   <AppText variant="label">{t('appearance')}</AppText><View style={styles.choices}>{themes.map(item=><Choice key={item} label={t(item)} selected={theme===item} onPress={()=>setTheme(item)}/>)}</View>
   <View style={[styles.separator,{backgroundColor:colors.border}]}/>
   <AppText variant="label">{t('language')}</AppText><View style={styles.choices}>{languages.map(item=><Choice key={item} label={languageNames[item]} selected={language===item} onPress={()=>setLanguage(item)}/>)}</View>
  </Section>
  <Section title={t('about')}><View style={styles.about}><View style={[styles.logo,{backgroundColor:colors.dark}]}><AppIcon name="scan" tintColor={colors.accent} size={25}/></View><View style={styles.rowCopy}><AppText variant="subtitle">SIKANA</AppText><AppText variant="caption" color={colors.textSecondary}>{t('aboutText')}</AppText><AppText variant="caption" color={colors.textSecondary}>Version 1.0.0</AppText></View></View></Section>
 </AppScreen>;
}
const styles=StyleSheet.create({heading:{gap:spacing.xs},section:{gap:spacing.md},card:{padding:spacing.lg,borderRadius:18,borderWidth:1,gap:spacing.md},settingRow:{minHeight:64,flexDirection:'row',alignItems:'center',gap:spacing.md},rowCopy:{flex:1,gap:3},separator:{height:StyleSheet.hairlineWidth},choices:{flexDirection:'row',flexWrap:'wrap',gap:spacing.sm},choice:{minHeight:40,paddingHorizontal:spacing.md,borderRadius:12,borderWidth:1,flexDirection:'row',alignItems:'center',gap:spacing.xs},about:{flexDirection:'row',alignItems:'center',gap:spacing.md},logo:{width:52,height:52,borderRadius:17,alignItems:'center',justifyContent:'center'}});
