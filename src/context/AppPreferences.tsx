import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeMode = 'system' | 'light' | 'dark';
export type Language = 'en' | 'fr' | 'rw';
const light = { primary:'#15803D', background:'#F4F7F4', surface:'#FFFFFF', text:'#111827', textSecondary:'#64748B', border:'#E2E8E5', iconBackground:'#E8F5EC', accent:'#22C55E', dark:'#111827', error:'#DC2626' };
const dark = { primary:'#4ADE80', background:'#09110C', surface:'#111C15', text:'#F3F4F6', textSecondary:'#A1A1AA', border:'#26372C', iconBackground:'#1B3524', accent:'#4ADE80', dark:'#050B07', error:'#F87171' };
const dictionary = {
 en:{home:'Home',scan:'Scan',documents:'Documents',settings:'Settings',scanning:'Scanning',auto:'Auto-enhance scans',autoHint:'Prepare captured pages for clearer reading.',originals:'Keep original images',originalsHint:'Retain the original capture alongside processed scans.',preferences:'App preferences',appearance:'Appearance',language:'Language',system:'System',light:'Light',dark:'Dark',about:'About',aboutText:'AI-powered document recognition',description:'Customize your SIKANA workspace and scanning preferences.'},
 fr:{home:'Accueil',scan:'Scanner',documents:'Documents',settings:'Paramètres',scanning:'Numérisation',auto:'Amélioration automatique',autoHint:'Améliorer la lisibilité des pages capturées.',originals:'Conserver les images originales',originalsHint:'Garder la capture originale avec le scan traité.',preferences:'Préférences',appearance:'Apparence',language:'Langue',system:'Système',light:'Clair',dark:'Sombre',about:'À propos',aboutText:'Reconnaissance de documents par IA',description:'Personnalisez votre espace SIKANA et les préférences de numérisation.'},
 rw:{home:'Ahabanza',scan:'Sikana',documents:'Inyandiko',settings:'Igenamiterere',scanning:'Gusikana',auto:'Kunoza amafoto byikora',autoHint:'Kunoza isomeka ry’inyandiko wafashe.',originals:'Bika amafoto y’umwimerere',originalsHint:'Bika ifoto y’umwimerere hamwe n’iyatunganyijwe.',preferences:'Igenamiterere',appearance:'Imigaragarire',language:'Ururimi',system:'Iya telefoni',light:'Urumuri',dark:'Umwijima',about:'Ibyerekeye SIKANA',aboutText:'Gusoma inyandiko hakoreshejwe AI',description:'Hindura imiterere ya SIKANA n’uburyo bwo gusikana.'}
} as const;
type Key = keyof typeof dictionary.en;
type Value = { theme:ThemeMode; language:Language; colors:typeof light; isDark:boolean; setTheme:(v:ThemeMode)=>void; setLanguage:(v:Language)=>void; t:(key:Key)=>string };
const PreferencesContext = createContext<Value | null>(null);
export function AppPreferencesProvider({children}:{children:ReactNode}) {
 const scheme=useColorScheme(); const [theme,setThemeState]=useState<ThemeMode>('system'); const [language,setLanguageState]=useState<Language>('en');
 useEffect(()=>{let alive=true; AsyncStorage.multiGet(['sikana.theme','sikana.language']).then(([a,b])=>{if(!alive)return;if(a[1]==='light'||a[1]==='dark'||a[1]==='system')setThemeState(a[1]);if(b[1]==='en'||b[1]==='fr'||b[1]==='rw')setLanguageState(b[1]);}).catch(()=>{});return()=>{alive=false};},[]);
 const setTheme=(v:ThemeMode)=>{setThemeState(v);void AsyncStorage.setItem('sikana.theme',v).catch(()=>{});};
 const setLanguage=(v:Language)=>{setLanguageState(v);void AsyncStorage.setItem('sikana.language',v).catch(()=>{});};
 const isDark=theme==='dark'||(theme==='system'&&scheme==='dark');
 const value=useMemo(()=>({theme,language,colors:isDark?dark:light,isDark,setTheme,setLanguage,t:(key:Key)=>dictionary[language][key]??dictionary.en[key]}),[theme,language,isDark]);
 return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
export function useAppPreferences(){const value=useContext(PreferencesContext);if(!value)throw new Error('useAppPreferences must be used inside AppPreferencesProvider');return value;}
