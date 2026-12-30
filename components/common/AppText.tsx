import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';

type AppTextProps = TextProps & {
  variant?: keyof typeof typography;
  color?: string;
};

export function AppText({
  variant = 'body',
  color = colors.text,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[styles.base, typography[variant] as TextStyle, { color }, style]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
