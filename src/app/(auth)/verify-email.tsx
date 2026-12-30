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
  type VerificationFormValues,
  verificationSchema,
} from '../../schemas/auth';

export default function VerifyEmailScreen() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: '' },
  });

  const onSubmit = async () => {
    setError('root.server', {
      type: 'server',
      message: backendUnavailableMessage,
    });
  };

  const onResend = () => {
    setError('root.server', {
      type: 'server',
      message: backendUnavailableMessage,
    });
  };

  return (
    <AppScreen>
      <AuthHeader
        title="Verify your email"
        description="Enter the 6-digit verification code sent to your email."
      />
      <View style={styles.form}>
        <Controller
          control={control}
          name="code"
          render={({ field, fieldState }) => (
            <AuthInput
              ref={field.ref}
              label="Verification code"
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              textContentType="oneTimeCode"
              maxLength={6}
            />
          )}
        />
        <AuthFormError message={errors.root?.server?.message} />
        <AuthButton
          label="Verify email"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
        <AuthButton
          label="Resend code"
          onPress={onResend}
          variant="secondary"
        />
      </View>
      <View style={styles.footer}>
        <AppText variant="caption" color={colors.textSecondary}>
          Verification will be completed through the authentication service.
        </AppText>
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
    gap: spacing.md,
    marginTop: 'auto',
    paddingTop: spacing.xl,
  },
});
