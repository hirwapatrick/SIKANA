import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { AuthButton } from '../../../components/auth/AuthButton';
import { AuthFormError } from '../../../components/auth/AuthFormError';
import { AuthHeader } from '../../../components/auth/AuthHeader';
import { AuthInput } from '../../../components/auth/AuthInput';
import { AuthTextLink } from '../../../components/auth/AuthTextLink';
import { AppScreen } from '../../../components/common/AppScreen';
import { spacing } from '../../../constants/spacing';
import {
  backendUnavailableMessage,
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from '../../schemas/auth';

export default function ForgotPasswordScreen() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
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
        title="Reset your password"
        description="Enter the email address linked to your SIKANA account."
      />
      <View style={styles.form}>
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="Email address"
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              keyboardType="email-address"
              autoComplete="email"
              textContentType="emailAddress"
            />
          )}
        />
        <AuthFormError message={errors.root?.server?.message} />
        <AuthButton
          label="Send reset link"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
        <AuthTextLink
          href="/(auth)/reset-password"
          label="I already have a reset link"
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
