import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';

type AuthTextLinkProps = {
  href: string;
  label: string;
};

export function AuthTextLink({ href, label }: AuthTextLinkProps) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={styles.link}>
        <AppText variant="label" color={colors.primary}>
          {label}
        </AppText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
});
