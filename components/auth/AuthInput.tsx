import { forwardRef } from 'react';
import {
  StyleSheet,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
  View,
} from 'react-native';

import { AppText } from '../common/AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type AuthInputProps = {
  label: string;
  value: string;
  error?: string;
  onBlur: () => void;
  onChangeText: (value: string) => void;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  keyboardType?: TextInputProps['keyboardType'];
  maxLength?: number;
  secureTextEntry?: boolean;
  textContentType?: TextInputProps['textContentType'];
};

export const AuthInput = forwardRef<TextInputInstance, AuthInputProps>(
  function AuthInput(
    {
      label,
      value,
      error,
      onBlur,
      onChangeText,
      autoCapitalize = 'none',
      autoComplete,
      keyboardType,
      maxLength,
      secureTextEntry = false,
      textContentType,
    },
    ref,
  ) {
    return (
      <View style={styles.field}>
        <AppText variant="label">{label}</AppText>
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          autoCorrect={false}
          keyboardType={keyboardType}
          maxLength={maxLength}
          onBlur={onBlur}
          onChangeText={onChangeText}
          placeholder={label}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={secureTextEntry}
          style={[styles.input, error ? styles.inputError : null]}
          textContentType={textContentType}
          value={value}
        />
        {error ? (
          <AppText variant="caption" color={colors.error} accessibilityRole="alert">
            {error}
          </AppText>
        ) : null}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  field: {
    gap: spacing.sm,
  },
  input: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    color: colors.text,
    fontSize: 16,
  },
  inputError: {
    borderColor: colors.error,
  },
});
