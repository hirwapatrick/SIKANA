import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AuthButton } from '../../../components/auth/AuthButton';
import { AuthFormError } from '../../../components/auth/AuthFormError';
import { AuthHeader } from '../../../components/auth/AuthHeader';
import { AuthInput } from '../../../components/auth/AuthInput';
import { AuthTextLink } from '../../../components/auth/AuthTextLink';
import { AppScreen } from '../../../components/common/AppScreen';
import { AppText } from '../../../components/common/AppText';
import { colors } from '../../../constants/colors';
import { spacing } from '../../../constants/spacing';
import {
  backendUnavailableMessage,
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '../../schemas/auth';

export default function ResetPasswordScreen() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = async () => {
    setError('root.server', {
      type: 'server',
      message: backendUnavailableMessage,
    });
  };

  return (
    <AppScreen>
      <AuthHeader
        title="Choose a new password"
        description="Enter and confirm a new password for your account."
      />
      <AppText variant="caption" color={colors.textSecondary}>
        This screen normally opens from a secure password-reset link. Reset
        tokens will be validated when the authentication API is connected.
      </AppText>
      <View style={styles.form}>
        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="New password"
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              secureTextEntry
              autoComplete="new-password"
              textContentType="newPassword"
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="Confirm new password"
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              secureTextEntry
              autoComplete="new-password"
              textContentType="newPassword"
            />
          )}
        />
        <AuthFormError message={errors.root?.server?.message} />
        <AuthButton
          label="Save new password"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </View>
      <View style={styles.footer}>
        <AuthTextLink href="/(auth)/login" label="Back to sign in" />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
    paddingTop: spacing.xl,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
});
