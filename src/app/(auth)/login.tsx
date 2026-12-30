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
  loginSchema,
  type LoginFormValues,
} from '../../schemas/auth';

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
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
        title="Welcome back"
        description="Sign in to access your SIKANA workspace."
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
              autoComplete="current-password"
              textContentType="password"
            />
          )}
        />
        <AuthTextLink href="/(auth)/forgot-password" label="Forgot password?" />
        <AuthFormError message={errors.root?.server?.message} />
        <AuthButton
          label="Sign in"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </View>
      <View style={styles.footer}>
        <AppText variant="caption">New to SIKANA?</AppText>
        <AuthTextLink href="/(auth)/register" label="Create an account" />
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
});
