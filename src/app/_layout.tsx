import '../../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppPreferencesProvider, useAppPreferences } from '../context/AppPreferences';

function AppNavigation(){
 const {colors,isDark}=useAppPreferences();
 return <><StatusBar style={isDark?'light':'dark'}/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.background}}}><Stack.Screen name="index"/><Stack.Screen name="(tabs)"/></Stack></>;
}
export default function RootLayout(){return <AppPreferencesProvider><AppNavigation/></AppPreferencesProvider>;}
