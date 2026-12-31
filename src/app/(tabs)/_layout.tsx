import { Tabs } from 'expo-router';
import { AppIcon } from '../../../components/common/AppIcon';
import { useAppPreferences } from '../../context/AppPreferences';
export const unstable_settings={anchor:'home'};
export default function TabLayout(){
 const {colors,t}=useAppPreferences();
 return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.textSecondary,tabBarLabelStyle:{fontSize:11,fontWeight:'600',marginTop:2},tabBarStyle:{height:70,paddingTop:9,paddingBottom:9,backgroundColor:colors.surface,borderTopColor:colors.border,borderTopWidth:1,elevation:0}}}>
 <Tabs.Screen name="home" options={{title:t('home'),tabBarIcon:({color,size})=><AppIcon name="home" tintColor={color} size={size}/>}}/>
 <Tabs.Screen name="scan" options={{title:t('scan'),tabBarIcon:({color,size})=><AppIcon name="scan" tintColor={color} size={size}/>}}/>
 <Tabs.Screen name="documents" options={{title:t('documents'),tabBarIcon:({color,size})=><AppIcon name="documents" tintColor={color} size={size}/>}}/>
 <Tabs.Screen name="settings" options={{title:t('settings'),tabBarIcon:({color,size})=><AppIcon name="settings" tintColor={color} size={size}/>}}/>
 </Tabs>;
}
