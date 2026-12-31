import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';
import { useAppPreferences } from '../../src/context/AppPreferences';
import { typography } from '../../constants/typography';
type AppTextProps=TextProps & {variant?:keyof typeof typography;color?:string};
export function AppText({variant='body',color,style,...props}:AppTextProps){
 const {colors}=useAppPreferences();
 return <Text {...props} style={[styles.base,typography[variant] as TextStyle,{color:color??colors.text},style]}/>;
}
const styles=StyleSheet.create({base:{includeFontPadding:false}});
