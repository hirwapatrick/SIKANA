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
import { spacing } from '../../../constants/spacing';
import {
  backendUnavailableMessage,
  registerSchema,
  type RegisterFormValues,
} from '../../schemas/auth';

export default function RegisterScreen() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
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
        title="Create your account"
        description="Set up your SIKANA workspace with your email."
      />
      <View style={styles.form}>
        <Controller
          control={control}
          name="fullName"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="Full name"
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
            />
          )}
        />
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
        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="Password"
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
              label="Confirm password"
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
          label="Create account"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </View>
      <View style={styles.footer}>
        <AppText variant="caption">Already have an account?</AppText>
        <AuthTextLink href="/(auth)/login" label="Sign in" />
      </View>
      <AuthTextLink href="/(auth)/verify-email" label="Verify an email code" />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
    paddingTop: spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
});
